import { NextResponse, type NextRequest } from 'next/server';
import { blogConfig } from './lib/blog/config';
import { BlogUnavailableError, readQuery } from './lib/blog/database';

// Root/blog loading boundaries can commit a streamed 200 before notFound().
// Check publication before rendering so direct requests get an actual 404/503.
export async function middleware(request: NextRequest) {
  let slug: string;
  try { slug = decodeURIComponent(request.nextUrl.pathname.split('/')[3] || ''); }
  catch { return missing(request); }
  if (!slug || slug.length > 200) return missing(request);
  try {
    const found = await readQuery(async sql => await sql`
      SELECT id FROM public.blog_posts
      WHERE locale = ${blogConfig.defaultLocale} AND slug = ${slug}
        AND status = 'published' LIMIT 1
    `);
    if (!found.length) return missing(request);
    const response = NextResponse.next();
    response.headers.set('Cache-Control', 'private, no-store');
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
export const config = { matcher: ['/en/blog/:slug'], runtime: 'nodejs' };
