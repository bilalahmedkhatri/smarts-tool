import type { Metadata } from 'next';
import { blogConfig, blogUrl } from './config';
import { postView } from './adapter';
import type { PostRow } from './types';

const copy = (value: unknown, fallback: string, max: number) => typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : fallback.slice(0, max);
export function postSeo(post: PostRow) {
  const view = postView(post);
  const stored = post.metadata_json || {};
  const expected = blogUrl(post.locale, post.slug);
  let canonical = expected;
  try {
    const candidate = new URL(String(stored.canonical_url));
    if (candidate.href === expected && !candidate.username && !candidate.password) canonical = candidate.href;
  } catch { /* Use the configured canonical for this exact published post. */ }
  const title = copy(stored.title, post.title, 300);
  const description = copy(stored.description, post.excerpt, 320);
  const images = view.visual ? [{ url: view.visual.src, alt: view.visual.alt }] : [];
  const metadata: Metadata = {
    title, description, alternates: { canonical }, authors: [{ name: post.author_name }],
    openGraph: { type: 'article', siteName: blogConfig.siteName, url: canonical, title, description,
      locale: 'en_US', publishedTime: view.publishDate, modifiedTime: view.modifiedDate,
      authors: [post.author_name], images },
    twitter: { card: images.length ? 'summary_large_image' : 'summary', title, description, images },
  };
  const structuredData = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${canonical}#article`,
    headline: post.title, description, inLanguage: post.locale, mainEntityOfPage: canonical,
    datePublished: view.publishDate, dateModified: view.modifiedDate,
    author: { '@type': 'Person', name: post.author_name,
      ...(post.author_designation ? { jobTitle: post.author_designation } : {}),
      ...(view.avatar ? { image: view.avatar } : {}) },
    ...(view.visual ? { image: [view.visual.src] } : {}),
  };
  return { metadata, structuredData };
}
export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
