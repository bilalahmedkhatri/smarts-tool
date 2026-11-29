import { NextResponse, type NextRequest } from 'next/server';
import { blogConfig } from './lib/blog/config';
import { BlogUnavailableError, readQuery } from './lib/blog/database';

const GONE_PREFIXES = ['/products', '/product', '/category', '/cart'];
const GONE_EXACT = new Set([
  '/acceptable-use',
  '/aml-policy',
  '/return-policy',
  '/refund-policy',
  '/kyc',
  '/security',
  '/complaints',
  '/pricing',
]);

const PUBLISHED_SLUG_TTL_MS = 60_000;
const publishedSlugCache = new Map<string, number>();

// Root/blog loading boundaries can commit a streamed 200 before notFound().
// Check publication before rendering so direct requests get an actual 404/503,
// and return 410 Gone for retired legacy e-commerce/policy URLs.
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    GONE_EXACT.has(pathname) ||
    GONE_PREFIXES.some(prefix => pathname === prefix || pathname.startsWith(`${prefix}/`))
  ) {
    return new NextResponse('This page has been permanently removed.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  let slug: string;
  try { slug = decodeURIComponent(pathname.split('/')[3] || ''); }
  catch { return missing(request); }
  if (!slug || slug.length > 200) return missing(request);

  if (slug === 'how-to-calculate-mortgage-payments') {
    return NextResponse.redirect(
      new URL('/en/blog/mortgage-calculator-estimate-your-monthly-home-payments', request.url),
      308,
    );
  }

  const now = Date.now();
  const cachedUntil = publishedSlugCache.get(slug);
  if (cachedUntil && cachedUntil > now) {
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response;
  }

  try {
    const found = await readQuery(async sql => await sql`
      SELECT id FROM public.blog_posts
      WHERE locale = ${blogConfig.defaultLocale} AND slug = ${slug}
        AND status = 'published' LIMIT 1
    `);
    if (!found.length) return missing(request);
    publishedSlugCache.set(slug, now + PUBLISHED_SLUG_TTL_MS);
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return response;
  } catch (error) {
    if (!(error instanceof BlogUnavailableError)) throw error;
    return new NextResponse('Blog content is temporarily unavailable. Please try again shortly.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '30', 'X-Robots-Tag': 'noindex' },
    });
  }
}

function missing(request: NextRequest) {
  return NextResponse.rewrite(new URL('/_not-found', request.url), {
    status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  });
}
export const config = {
  matcher: [
    '/en/blog/:slug',
    '/products',
    '/products/:path*',
    '/product/:path*',
    '/category/:path*',
    '/cart/:path*',
    '/acceptable-use',
    '/aml-policy',
    '/return-policy',
    '/refund-policy',
    '/kyc',
    '/security',
    '/complaints',
    '/pricing',
  ],
  runtime: 'nodejs',
};
