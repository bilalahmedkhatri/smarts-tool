import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blogConfig, blogPath } from '@/lib/blog/config';
import { getPost, recentPosts } from '@/lib/blog/queries';
import { documentHeadings } from '@/lib/blog/document';
import BlogAuthorCard from '@/components/BlogAuthorCard';
import BlogTableOfContents from '@/components/BlogTableOfContents';
import BlogCard from '@/components/BlogCard';
import { BlogContent } from '@/lib/blog/renderer';
import { postView } from '@/lib/blog/adapter';
import { postSeo, serializeJsonLd } from '@/lib/blog/seo';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPost(blogConfig.defaultLocale, slug);
  if (!result) notFound();
  return postSeo(result.post).metadata;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const result = await getPost(blogConfig.defaultLocale, slug);
  if (!result) notFound();
  const { post, document, assets } = result;
  const view = postView(post);
  const headings = documentHeadings(document);
  const hasHeadings = headings.some(entry => entry.heading.trim());
  const recent = await recentPosts(blogConfig.defaultLocale, post.id);
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className={hasHeadings ? 'grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12' : 'mx-auto max-w-3xl'}>
        <article className="min-w-0">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(postSeo(post).structuredData) }} />
          <div className="mb-8">
            <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
              <span className="font-semibold text-blue-600 uppercase tracking-wider">{view.category}</span>
              <span>&bull;</span>
              <time dateTime={view.publishDate}>
                {new Date(view.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
              </time>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-3 mt-5 text-sm text-slate-600">
              {view.avatar && <img src={view.avatar} alt={post.author_name} width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" loading="lazy" />}
              <span>{post.author_name}{post.author_designation && ` · ${post.author_designation}`}</span>
            </div>
          </div>
          {view.visual && <figure className="mb-8"><img src={view.visual.src} alt={view.visual.alt} width={post.cover?.width || undefined} height={post.cover?.height || undefined} className="w-full h-auto rounded-2xl" />{post.cover?.caption && <figcaption className="mt-2 text-sm text-slate-500">{post.cover.caption}</figcaption>}</figure>}
          <div className="prose prose-lg prose-slate max-w-none prose-a:text-blue-600 hover:prose-a:text-blue-800">
            <BlogContent document={document} assets={assets} />
          </div>
          <BlogAuthorCard name={post.author_name} designation={post.author_designation} description={post.author_description} avatar={view.avatar} />
        </article>
      {hasHeadings && (
        <aside className="order-first min-w-0 lg:order-last lg:sticky lg:top-28">
          <BlogTableOfContents headings={headings} />
        </aside>
      )}
      </div>
      {recent.length > 0 && (
        <section aria-labelledby="recent-posts-title" className="mt-16 border-t border-slate-200 pt-10">
          <h2 id="recent-posts-title" className="mb-6 text-2xl font-bold text-slate-900">Recently added & updated</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map(postView).map(item => {
              const updated = new Date(item.modifiedDate) > new Date(item.publishDate);
              return <BlogCard key={item.slug} href={blogPath(blogConfig.defaultLocale, item.slug)} title={item.title} category={item.category} image={item.visual} publishDate={updated ? item.modifiedDate : item.publishDate} dateLabel={updated ? 'Updated' : 'Published'} />;
            })}
          </div>
        </section>
      )}
    </div>
  );
}
