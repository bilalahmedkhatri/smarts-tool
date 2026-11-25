import type { MetadataRoute } from 'next';
import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';
import { publishedIndex } from '@/lib/blog/queries';
import { blogUrl } from '@/lib/blog/config';
import { US_STATES_TAX_DATA } from '@/lib/data/us-states-tax-2026';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await publishedIndex();
  const stateRoutes = US_STATES_TAX_DATA.map((state) => ({
    url: new URL(`/tax/paycheck-calculator/${state.slug}`, SITE_URL).href,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [
    ...canonicalRoutes.map(({ path, priority }) => ({
      url: new URL(path, SITE_URL).href,
      changeFrequency: path.includes('blog') ? ('weekly' as const) : ('monthly' as const),
      priority,
    })),
    ...stateRoutes,
    ...posts.map(post => ({
      url: blogUrl(post.locale, post.slug),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];
}
