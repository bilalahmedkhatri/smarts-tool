import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';
import { discoveryPublishedIndex } from '@/lib/discovery-published-index';
import { blogPath } from '@/lib/blog/config';
import { supports2027 } from '@/lib/tax/state-paycheck-2026';
import { US_STATES_MORTGAGE_DATA } from '@/lib/data/us-states-mortgage-2026';
import { US_STATES_TAX_DATA } from '@/lib/data/us-states-tax-2026';

export const dynamic = 'force-dynamic';

export async function GET() {
  const posts = await discoveryPublishedIndex();
  const tools = canonicalRoutes.filter(({ path }) =>
    /^\/(loans|credit|tax|investing|health-tools)\//.test(path)
  );
  const statePaycheckTools = US_STATES_TAX_DATA.map(({ slug, name }) => ({
    title: `${name} Paycheck Calculator (${supports2027(slug) ? "2026–2027" : "2026"})`,
    path: `/tax/paycheck-calculator/${slug}`,
    priority: 0.75,
  }));
  const stateMortgageTools = US_STATES_MORTGAGE_DATA.map(({ slug, name }) => ({ title: `${name} Mortgage Calculator`, path: `/loans/mortgage-calculator/${slug}`, priority: 0.75 }));
  const pages = [...canonicalRoutes.filter((route) => !tools.includes(route)), ...posts.map(post => ({ title: post.title.replace(/[\r\n\[\]]/g, ' '), path: blogPath(post.locale, post.slug), priority: 0.6 }))];
  const links = (routes: typeof canonicalRoutes) => routes
    .map(({ title, path }) => `- [${title}](${new URL(path, SITE_URL).href})`)
    .join('\n');

  return new Response([
    '# E-Sahulat',
    '',
    '> Free financial and health calculators. Calculations run in your browser.',
    '',
    '## Calculators',
    links(tools),
    '',
    '## US state paycheck calculators',
    links(statePaycheckTools),
    '',
    '## US state mortgage calculators',
    links(stateMortgageTools),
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
