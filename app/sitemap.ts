import type { MetadataRoute } from 'next';
import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';
import { discoveryPublishedIndex } from '@/lib/discovery-published-index';
import { blogUrl } from '@/lib/blog/config';
import { US_STATES_TAX_DATA } from '@/lib/data/us-states-tax-2026';
import { US_STATES_MORTGAGE_DATA } from '@/lib/data/us-states-mortgage-2026';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await discoveryPublishedIndex();
  const statePaycheckRoutes = US_STATES_TAX_DATA.map((state) => ({
    url: new URL(`/tax/paycheck-calculator/${state.slug}`, SITE_URL).href,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));
  const stateMortgageRoutes = US_STATES_MORTGAGE_DATA.map((state) => ({
    url: new URL(`/loans/mortgage-calculator/${state.slug}`, SITE_URL).href,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [
    ...canonicalRoutes.map(({ path, priority }) => ({
      url: new URL(path, SITE_URL).href,
      changeFrequency: path.includes('blog') ? ('weekly' as const) : ('monthly' as const),
      priority,
    })),
    ...statePaycheckRoutes,
    ...stateMortgageRoutes,
    ...posts.map(post => ({
      url: blogUrl(post.locale, post.slug),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
