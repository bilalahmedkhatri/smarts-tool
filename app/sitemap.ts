import type { MetadataRoute } from 'next';
import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';
import { publishedIndex } from '@/lib/blog/queries';
import { blogUrl } from '@/lib/blog/config';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await publishedIndex();
  return [...canonicalRoutes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).href,
    changeFrequency: 'monthly' as const,
    priority,
  })), ...posts.map(post => ({ url: blogUrl(post.locale, post.slug), lastModified: post.updated_at || post.published_at, changeFrequency: 'weekly' as const, priority: 0.6 }))];
}
