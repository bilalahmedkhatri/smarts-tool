import postgres from 'postgres';

const connection = process.env.BLOG_DATABASE_URL;
const sql = postgres(connection, { ssl: 'verify-full', max: 1 });

async function main() {
  try {
    const assets = await sql`
      SELECT id, original_filename, public_url, media_type, alt_text, width, height 
      FROM public.blog_assets 
      ORDER BY id ASC
    `;
    console.log('--- ASSETS (count: ' + assets.length + ') ---');
    for (const a of assets) {
      console.log(`ID ${a.id}: [${a.media_type}] ${a.original_filename} -> ${a.public_url}`);
    }

    const posts = await sql`
      SELECT id, title, slug, author_name, author_designation, author_avatar_url, author_description, cover_asset_id
      FROM public.blog_posts
      WHERE id <= 12
      ORDER BY id ASC
    `;
    console.log('\n--- EXISTING POSTS AUTHORS & COVERS ---');
    for (const p of posts) {
      console.log(`Post ${p.id} (${p.slug}):`);
      console.log(`  Author: ${p.author_name} (${p.author_designation})`);
      console.log(`  Avatar: ${p.author_avatar_url}`);
      console.log(`  Bio: ${p.author_description?.slice(0, 80)}...`);
      console.log(`  Cover Asset ID: ${p.cover_asset_id}`);
    }
  } catch (err) {
    console.error('Inspect error:', err);
  } finally {
    await sql.end();
  }
}

main();
