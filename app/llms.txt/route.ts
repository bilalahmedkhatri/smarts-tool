import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';
import { publishedIndex } from '@/lib/blog/queries';
import { blogPath } from '@/lib/blog/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const posts = await publishedIndex();
  const tools = canonicalRoutes.filter(({ path }) =>
    /^\/(loans|credit|tax|investing|health-tools)\//.test(path)
  );
  const pages = [...canonicalRoutes.filter((route) => !tools.includes(route)), ...posts.map(post => ({ title: post.title.replace(/[\r\n\[\]]/g, ' '), path: blogPath(post.locale, post.slug), priority: 0.6 }))];
  const links = (routes: typeof canonicalRoutes) => routes
    .map(({ title, path }) => `- [${title}](${new URL(path, SITE_URL).href})`)
    .join('\n');

  return new Response([
    '# SmartTools',
    '',
    '> Free financial and health calculators. Calculations run in your browser.',
    '',
    '## Calculators',
    links(tools),
    '',
    '## Pages and guides',
    links(pages),
    '',
    '## Crawl resources',
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [Robots](${SITE_URL}/robots.txt)`,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
