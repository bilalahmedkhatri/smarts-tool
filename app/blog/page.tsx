import { Metadata } from 'next';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import { listPosts, normalizePage } from '@/lib/blog/queries';
import { blogConfig, blogPath } from '@/lib/blog/config';
import { postView } from '@/lib/blog/adapter';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Financial Blog & Guides – SmartTools',
  description: 'Expert advice, financial guides, and tips on mortgages, personal loans, credit cards, investing, and more.',
  alternates: { canonical: '/blog' },
  keywords: ['financial blog', 'money tips', 'personal finance guides', 'investment advice', 'loan tips'],
};



export default async function BlogIndexPage({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const params = await searchParams;
  const category = typeof params.category === 'string' ? params.category.slice(0, 160) : undefined;
  const result = await listPosts(blogConfig.defaultLocale, normalizePage(params.page), blogConfig.pageSize, category);
  const pageLink = (page: number) => {
    const query = new URLSearchParams({ page: String(page) });
    if (category) query.set('category', category);
    return `${blogConfig.routeBase}?${query}`;
  };
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Financial Guides & Insights</h1>
        <p className="text-xl text-slate-600">
          Make smarter financial decisions with our expert-written guides, tips, and strategies.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
