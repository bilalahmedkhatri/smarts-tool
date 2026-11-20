# Reusable PostgreSQL blog

SmartTools keeps its existing `/en/blog` listing cards, article layout and prose styles. The reader uses this application's PostgreSQL database directly. No admin API, gateway target lookup, uploads, author table or browser database connection is involved.

## Setup

1. Set `BLOG_DATABASE_URL` in `.env.local` and Vercel, preferably using a dedicated SELECT-only role. Set `BLOG_DATABASE_POOLER=true` for a transaction pooler and keep verified TLS enabled. Restart after environment changes. Never use a `NEXT_PUBLIC_` name for these values.
2. For an **empty dedicated database only**, have the database owner review and manually execute `lib/blog/schema.sql`. It creates the three content tables and the backend's separate `blog_schema_version` marker at `blog_0003`, in one transaction. Nothing executes this file at startup or during builds. It deliberately does not use `IF NOT EXISTS` or overwrite existing tables. Existing databases must be inspected and upgraded through the backend migration owner instead of rerunning this file.
3. Configure `BLOG_MEDIA_ORIGINS` with only the exact HTTPS origins serving this application's registered public assets, for example the actual B2 bucket/CDN origin. Add an author-avatar origin only if needed. Empty means external media is omitted. Wildcards, data URLs and arbitrary iframe URLs are rejected. Public media uses native responsive image/audio/video elements, so Next image optimizer remote patterns are not needed. YouTube uses a separately validated hostname and 11-character video ID.
4. Configure the existing admin target to write to this same application database and use `https://www.e-sahulat.com/en/blog` as its public blog base. The reader supports `en`; it does not invent locale routes or translations.

The implementation was based on the actual authoritative backend sources at `D:/AIModels_SearchAPIS/app/blog/schema.py` and `app/blog/migrations/schema_v1.py`, `schema_v2.py`, `schema_v3.py`. The exact asset alternative-text column is `alt_text`, not `alt`. Current fields also include nullable `uploaded_by_membership_id` on assets and `author_description` on posts. The uploader identifier has no foreign key to the admin database.

On 2026-10-30, after the operator configured `.env.local` and explicitly requested table creation, the configured live database was inspected: its public schema was empty. `schema.sql` was applied in one transaction using `scripts/blog-schema.mjs --apply`. A fresh connection confirmed all four tables, 39 columns, 10 content-table indexes and revision `blog_0003`; posts, categories and assets each contained zero records. No content was seeded. A dedicated reader role, admin target, B2 origins, application rendering and deployment remain unverified. No tests/builds/lint/type checks/browser checks were run.

`node scripts/blog-schema.mjs` performs a read-only schema inspection using the local environment. `node scripts/blog-schema.mjs --apply` is an explicit operator command that refuses any non-empty public schema, applies the SQL transactionally and verifies it before commit. Neither command is invoked by application startup or builds. Connection errors are sanitized and credentials are not printed.

Example grants for an **already provisioned** reader role (replace `blog_reader` with your role; run manually as the owner):

```sql
GRANT USAGE ON SCHEMA public TO blog_reader;
GRANT SELECT ON public.blog_posts, public.blog_categories, public.blog_assets TO blog_reader;
```

The reader additionally executes each operation inside a read-only transaction. Do not give its role writes or DDL privileges. Table ownership and admin write credentials belong to the existing backend, separately.

## Files and reuse

| File | Responsibility |
| --- | --- |
| `database.ts` | Server-only connection singleton, pooler handling, read-only transactions, sanitized errors |
| `schema.sql` | Manual bootstrap for an empty app database, aligned with backend `blog_0003` |
| `queries.ts`, `types.ts` | Published-only listing/detail/index queries and batched asset resolution |
| `document.ts` | v1 validation, bounded traversal and asset reference extraction |
| `renderer.tsx`, `urls.ts` | Escaped React article rendering and URL/media checks |
| `config.ts` | Application origin, locale, blog base, pagination and media configuration |
| `adapter.ts`, `seo.ts` | UI mapping and Next metadata/BlogPosting adapter |

Copy `lib/blog` into another application, install `postgres` and `server-only`, then change `config.ts` (including its site-origin import), environment values, `adapter.ts`/`seo.ts`, and the receiving page components to match that application's UI. Keep queries, types, document validation and rendering behavior shared. For a localized app, make `routeBase`/`blogPath` locale aware and provide the route's validated locale to queries. Adjust the Open Graph locale mapping in `seo.ts` accordingly. Keep schema ownership with the same backend migration system.

This project had no direct database dependency/helper to reuse. The PostgreSQL driver and `server-only` dependency were added. Next remains on major version 15, with a 15.5 minimum for stable Node.js middleware support. The root `middleware.ts` publication preflight must also be adapted to another application's route/locale structure; merge it with any existing middleware. It performs one additional small indexed SELECT on article requests to return real 404s before root/blog loading boundaries stream a response. Unknown/draft/archived/wrong-locale posts are not rendered; DB failures return a sanitized 503 at this preflight. Detail and metadata queries independently recheck publication.

## Publication, pagination and caching

- `/en/blog?page=2` uses 12 records per page. `?category=category-slug` filters by category through bound SQL parameters. Pages/page sizes are bounded and ordered by `published_at DESC, id DESC`; joins load category/cover without N+1 queries.
- Detail lookup uses exact stored locale/slug and never regenerates slugs. Author identity/biography/avatar are the saved post snapshot.
- Listing, article, sitemap and `llms.txt` are dynamic, with no cross-request content cache. React `cache()` only deduplicates detail reads within one request. Admin changes appear on the next server request; an already open page must navigate/refresh to see changes. No webhook/invalidation secret is required.
- Prepared statements are disabled for every connection, including unrecognized poolers. The connection pool is capped at 3 for detected/configured poolers and 5 otherwise, with a 5-second connect timeout, 20-second idle timeout and 300-second connection lifetime. Transactions apply an 8-second statement timeout and 2-second lock timeout through `SET LOCAL`, avoiding incompatible startup parameters.
- Content validation permits v1 documents up to 1 MiB, 8,000 nodes, 200,000 text characters and depth 24. Unsupported nodes/versions show a controlled content message. Standard image/audio/youtube nodes, legacy custom media, marks and tables are supported. Media IDs and standard media URLs resolve against this app's asset table in one batched query and are checked against their media type. Text/attributes use React escaping; only safely serialized JSON-LD uses script markup.
- Metadata uses stored title/description and accepts a stored canonical only when it exactly matches this app's configured post URL. Social images and author data come from the resolved post snapshot/assets. No fabricated author, image or date is substituted. JSON-LD escapes `<`, `>`, `&` and Unicode line separators.
- Sitemap/`llms.txt` use the same published index with a 45,000-post ceiling; larger sites must split the index. Database failures propagate rather than serving an apparently complete stale/mock index. Existing static calculator/legal routes are retained.
- The previous three scaffold blog articles are no longer used by routes or discovery. `lib/blog-posts.ts` remains as an unused source file; nothing is silently imported or seeded into the database.

## Changed integration files

`app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/blog/error.tsx`, `middleware.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `lib/site-routes.ts`, `.env.example`, `package.json`, `package-lock.json`, and this `lib/blog` module. Calculator logic, admin UI, permissions and existing database records are unchanged.

English canonical routes are /en/blog and /en/blog/[slug]. Legacy /blog and nested paths permanently redirect (308) to /en/blog, preserving query parameters. Listing metadata, discovery URLs and homepage links use the English canonical base. No other locales are enabled by this route change.

