import type { MetadataRoute } from 'next';
import { canonicalRoutes, SITE_URL } from '@/lib/site-routes';

export default function sitemap(): MetadataRoute.Sitemap {
  return canonicalRoutes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).href,
    changeFrequency: 'monthly',
    priority,
  }));
}
