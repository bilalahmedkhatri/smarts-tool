import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';

export const dynamic = 'force-static';

export function GET() {
  const tools = canonicalRoutes.filter(({ path }) =>
    /^\/(loans|credit|tax|investing|health-tools)\//.test(path)
  );
  const pages = canonicalRoutes.filter((route) => !tools.includes(route));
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
