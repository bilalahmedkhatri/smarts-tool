// Explicit operator command only; never invoked by Next.js or package scripts.
// node scripts/blog-schema.mjs          -- inspect configured database
// node scripts/blog-schema.mjs --apply  -- bootstrap an empty public schema
import { readFile } from 'node:fs/promises';
import nextEnv from '@next/env';
import postgres from 'postgres';

nextEnv.loadEnvConfig(process.cwd(), true);
const apply = process.argv.includes('--apply');
let db;
try {
  const connection = process.env.BLOG_DATABASE_URL;
  if (!connection?.trim()) throw Object.assign(new Error(), { code: 'BLOG_DATABASE_URL_MISSING' });
  const url = new URL(connection);
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw Object.assign(new Error(), { code: 'BLOG_DATABASE_URL_INVALID' });
  db = postgres(connection, {
    prepare: false, max: 1, connect_timeout: 8, idle_timeout: 5, max_lifetime: 60,
    ssl: process.env.BLOG_DATABASE_SSL === 'disable' ? false : 'verify-full',
    onnotice: () => {},
  });
  const result = await db.begin(apply ? 'read write' : 'read only', async sql => {
    await sql`SET LOCAL statement_timeout = '15s'`;
    await sql`SET LOCAL lock_timeout = '3s'`;
    if (apply) await sql`SELECT pg_advisory_xact_lock(143721, 3)`;
    const tables = await sql`
      SELECT c.relname AS name FROM pg_catalog.pg_class c
      JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v', 'm', 'f')
      ORDER BY c.relname
    `;
    if (apply) {
      if (tables.length) throw Object.assign(new Error(), { code: 'PUBLIC_SCHEMA_NOT_EMPTY' });
      const source = await readFile(new URL('../lib/blog/schema.sql', import.meta.url), 'utf8');
      // The transaction is owned here so any DDL/verification failure rolls back everything.
      const body = source.replace(/^BEGIN;\s*$/m, '').replace(/^COMMIT;\s*$/m, '');
      await sql.unsafe(body).simple();
    }
    const columns = await sql`
      SELECT table_name, column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name IN (
        'blog_posts', 'blog_categories', 'blog_assets', 'blog_schema_version')
      ORDER BY table_name, ordinal_position
    `;
    const indexes = await sql`
      SELECT tablename, indexname FROM pg_catalog.pg_indexes
      WHERE schemaname = 'public' AND tablename IN ('blog_posts', 'blog_categories', 'blog_assets')
      ORDER BY tablename, indexname
    `;
    const hasVersion = columns.some(column => column.table_name === 'blog_schema_version');
    const versions = hasVersion ? await sql`SELECT version_num FROM public.blog_schema_version` : [];
    const counts = [];
    for (const table of ['blog_posts', 'blog_categories', 'blog_assets']) {
      if (columns.some(column => column.table_name === table)) {
        const [row] = await sql`SELECT count(*)::integer AS count FROM public.${sql(table)}`;
        counts.push({ table, count: row.count });
      }
    }
    if (apply && (columns.length !== 39 || versions.length !== 1 || versions[0].version_num !== 'blog_0003')) {
      throw Object.assign(new Error(), { code: 'SCHEMA_VERIFICATION_FAILED' });
    }
    return { action: apply ? 'created' : 'inspected', existingPublicTables: tables.map(table => table.name), columns, indexes, versions, counts };
  });
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  const code = typeof error?.code === 'string' && /^[A-Z0-9_]{2,60}$/.test(error.code) ? error.code : 'BLOG_SCHEMA_OPERATION_FAILED';
  console.error(JSON.stringify({ error: code }));
  process.exitCode = 1;
} finally {
  if (db) await db.end({ timeout: 3 });
}
