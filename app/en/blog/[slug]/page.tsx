import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blogConfig, blogPath } from '@/lib/blog/config';
import { getPost, recentPosts } from '@/lib/blog/queries';
import { documentHeadings } from '@/lib/blog/document';
import BlogAuthorCard from '@/components/BlogAuthorCard';
import BlogTableOfContents from '@/components/BlogTableOfContents';
import BlogCard from '@/components/BlogCard';
import BlogResources from '@/components/BlogResources';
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
    <div className="w-full py-12">
      <div className={hasHeadings
        ? 'grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[14rem_minmax(0,1fr)_16rem]'
        : 'grid items-start gap-8 xl:grid-cols-[14rem_minmax(0,1fr)]'}>
        <aside aria-label="Useful resources" className="order-3 min-w-0 lg:col-span-full xl:order-1 xl:col-span-1 xl:sticky xl:top-28">
          <BlogResources category={view.category} />
        </aside>
        <article className="order-2 min-w-0 break-words lg:order-1 xl:order-2">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(postSeo(post).structuredData) }} />
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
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
          <aside className="order-1 min-w-0 lg:order-2 lg:sticky lg:top-28 xl:order-3">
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
