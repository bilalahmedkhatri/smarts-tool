import { Metadata } from 'next';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import { listPosts, normalizePage } from '@/lib/blog/queries';
import { listCategories } from '@/lib/blog/categories';
import { BlogUnavailableError } from '@/lib/blog/database';
import BlogCategoryFilter from '@/components/BlogCategoryFilter';
import { blogConfig, blogPath } from '@/lib/blog/config';
import { postView } from '@/lib/blog/adapter';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Financial Blog & Guides',
  description: 'Expert advice, financial guides, and tips on mortgages, personal loans, credit cards, investing, and more.',
  alternates: { canonical: blogConfig.routeBase },
  keywords: ['financial blog', 'money tips', 'personal finance guides', 'investment advice', 'loan tips'],
};

export default async function BlogIndexPage({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const params = await searchParams;
  const category = typeof params.category === 'string' && params.category.trim() ? params.category.trim().slice(0, 160) : undefined;
  const categories = await listCategories().catch(error => {
    if (!(error instanceof BlogUnavailableError)) throw error;
    return [];
  });
  const result = await listPosts(blogConfig.defaultLocale, normalizePage(params.page), blogConfig.pageSize, category);
  const pageLink = (page: number) => {
    const query = new URLSearchParams({ page: String(page) });
    if (category) query.set('category', category);
    return `${blogConfig.routeBase}?${query}`;
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Financial Guides & Insights',
    description: 'Expert advice, financial guides, and tips on mortgages, personal loans, credit cards, investing, and more.',
    url: 'https://www.e-sahulat.com/en/blog',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: result.posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://www.e-sahulat.com${blogPath(blogConfig.defaultLocale, post.slug)}`,
        name: post.title,
      })),
    },
  };

  return (
    <div className="w-full py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Financial Guides & Insights</h1>
        <p className="text-xl text-slate-600">
          Make smarter financial decisions with our expert-written guides, tips, and strategies.
        </p>
      </header>

      <BlogCategoryFilter action={blogConfig.routeBase} categories={categories} selected={category} labels={{ category: 'Category', all: 'All categories', apply: 'Apply' }} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {result.posts.map(postView).map((post) => (
          <BlogCard
            key={post.slug}
            href={blogPath(blogConfig.defaultLocale, post.slug)}
            title={post.title}
            category={post.category}
            publishDate={post.publishDate}
            image={post.visual}
          />
        ))}
        {!result.posts.length && <p className="col-span-full text-slate-600">No published articles found.</p>}
      </div>
      <nav aria-label="Blog pagination" className="flex items-center gap-6 mt-8 text-blue-600">
        {result.page > 1 && <Link href={pageLink(result.page - 1)} rel="prev">Previous</Link>}
        <span className="text-slate-600">Page {result.page}</span>
        {result.hasNext && <Link href={pageLink(result.page + 1)} rel="next">Next</Link>}
      </nav>
    </div>
  );
}
