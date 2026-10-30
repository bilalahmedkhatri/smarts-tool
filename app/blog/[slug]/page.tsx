import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { blogConfig } from '@/lib/blog/config';
import { getPost } from '@/lib/blog/queries';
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
  return (
    <article className="max-w-3xl mx-auto py-12 px-4">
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
        {post.author_description && <p className="mt-2 text-sm text-slate-600">{post.author_description}</p>}
        <div className="flex items-center gap-3 mt-5 text-sm text-slate-600">
          {view.avatar && <img src={view.avatar} alt={post.author_name} width={40} height={40} className="rounded-full" loading="lazy" />}
          <span>{post.author_name}{post.author_designation && ` · ${post.author_designation}`}</span>
        </div>
      </div>
      {view.visual && <figure className="mb-8"><img src={view.visual.src} alt={view.visual.alt} width={post.cover?.width || undefined} height={post.cover?.height || undefined} className="w-full h-auto rounded-2xl" />{post.cover?.caption && <figcaption className="mt-2 text-sm text-slate-500">{post.cover.caption}</figcaption>}</figure>}
      <div className="prose prose-lg prose-slate max-w-none prose-a:text-blue-600 hover:prose-a:text-blue-800">
        <BlogContent document={document} assets={assets} />
      </div>
    </article>
  );
}
