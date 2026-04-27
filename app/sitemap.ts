import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://smarts-tool.vercel.app';

  const routes = [
    { url: '', priority: 1.0, changeFrequency: 'monthly' as const },
    { url: '/salary-tax', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/bmi', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/investment', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/loan-comparison', priority: 0.8, changeFrequency: 'monthly' as const },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
