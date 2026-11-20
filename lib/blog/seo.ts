import type { Metadata } from 'next';
import { blogConfig, blogUrl } from './config';
import { postView } from './adapter';
import type { PostRow } from './types';

function resolveTitle(post: PostRow): string {
  const meta = (post.metadata_json || {}) as Record<string, unknown>;
  const metaSeo = (typeof meta.seo === 'object' && meta.seo !== null ? meta.seo : {}) as Record<string, unknown>;
  const detailsSeo = post.blog_details_json?.seo || {};

  const candidates = [
    detailsSeo.seo_title,
    meta.seo_title,
    metaSeo.seo_title,
    meta.title,
    post.title,
  ];

  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) {
      return c.trim().slice(0, 300);
    }
  }
  return (post.title || '').trim().slice(0, 300);
}

function resolveDescription(post: PostRow): string {
  const meta = (post.metadata_json || {}) as Record<string, unknown>;
  const metaSeo = (typeof meta.seo === 'object' && meta.seo !== null ? meta.seo : {}) as Record<string, unknown>;
  const detailsSeo = post.blog_details_json?.seo || {};

  const candidates = [
    detailsSeo.meta_description,
    meta.meta_description,
    metaSeo.meta_description,
    meta.description,
    post.excerpt,
  ];

  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) {
      return c.trim().slice(0, 320);
    }
  }
  return (post.excerpt || '').trim().slice(0, 320);
}

function resolveKeywords(post: PostRow): { primaryKeyword: string | null; keywordsList: string[] } {
  const meta = (post.metadata_json || {}) as Record<string, unknown>;
  const metaSeo = (typeof meta.seo === 'object' && meta.seo !== null ? meta.seo : {}) as Record<string, unknown>;
  const detailsSeo = post.blog_details_json?.seo || {};

  let primaryKeyword: string | null = null;
  const pkCandidates = [
    detailsSeo.primary_keyword,
    meta.primary_keyword,
    metaSeo.primary_keyword,
  ];
  for (const pk of pkCandidates) {
    if (typeof pk === 'string' && pk.trim()) {
      primaryKeyword = pk.trim();
      break;
    }
  }

  const skCandidates = [
    detailsSeo.secondary_keywords,
    meta.secondary_keywords,
    metaSeo.secondary_keywords,
  ];
  let secondaryKeywords: unknown = null;
  for (const sk of skCandidates) {
    if (sk !== undefined && sk !== null) {
      secondaryKeywords = sk;
      break;
    }
  }

  const rawList: string[] = [];
  if (primaryKeyword) {
    rawList.push(primaryKeyword);
  }
  if (Array.isArray(secondaryKeywords)) {
    for (const item of secondaryKeywords) {
      if (typeof item === 'string' && item.trim()) {
        rawList.push(item.trim());
      }
    }
  } else if (typeof secondaryKeywords === 'string' && secondaryKeywords.trim()) {
    for (const item of secondaryKeywords.split(',')) {
      if (item.trim()) rawList.push(item.trim());
    }
  }

  const seen = new Set<string>();
  const keywordsList: string[] = [];
  for (const kw of rawList) {
    const normalized = kw.toLowerCase();
    if (!seen.has(normalized)) {
      seen.add(normalized);
      keywordsList.push(kw);
    }
  }

  return { primaryKeyword, keywordsList };
}

export function postSeo(post: PostRow) {
  const view = postView(post);
  const stored = post.metadata_json || {};
  const expected = blogUrl(post.locale, post.slug);
  let canonical = expected;
  try {
    const candidate = new URL(String(stored.canonical_url));
    if (candidate.href === expected && !candidate.username && !candidate.password) canonical = candidate.href;
  } catch { /* Use the configured canonical for this exact published post. */ }

  const title = resolveTitle(post);
  const description = resolveDescription(post);
  const { primaryKeyword, keywordsList } = resolveKeywords(post);

  const images = view.visual ? [{ url: view.visual.src, alt: view.visual.alt }] : [];
  const metadata: Metadata = {
    title,
    description,
    alternates: { canonical },
    authors: [{ name: post.author_name }],
    ...(keywordsList.length ? { keywords: keywordsList } : {}),
    openGraph: {
      type: 'article',
      siteName: blogConfig.siteName,
      url: canonical,
      title,
      description,
      locale: 'en_US',
      publishedTime: view.publishDate,
      modifiedTime: view.modifiedDate,
      authors: [post.author_name],
      images,
    },
    twitter: {
      card: images.length ? 'summary_large_image' : 'summary',
      title,
      description,
      images,
    },
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    headline: title,
    description,
    inLanguage: post.locale,
    mainEntityOfPage: canonical,
    datePublished: view.publishDate,
    dateModified: view.modifiedDate,
    author: {
      '@type': 'Person',
      name: post.author_name,
      ...(post.author_designation ? { jobTitle: post.author_designation } : {}),
      ...(view.avatar ? { image: view.avatar } : {})
    },
    ...(view.visual ? { image: [view.visual.src] } : {}),
    ...(keywordsList.length ? { keywords: keywordsList.join(', ') } : {}),
    ...(primaryKeyword ? { about: { '@type': 'Thing', name: primaryKeyword } } : {}),
  };

  return { metadata, structuredData };
}

export const serializeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
