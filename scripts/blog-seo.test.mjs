import assert from 'node:assert/strict';
import { test } from 'node:test';
import { postSeo, serializeJsonLd } from '../lib/blog/seo.ts';

const basePost = {
  id: 1,
  locale: 'en',
  title: 'Default Post Title',
  slug: 'test-post',
  excerpt: 'Default post excerpt for testing.',
  content_schema_version: 1,
  metadata_json: {},
  author_name: 'Jane Doe',
  author_designation: 'Senior Financial Analyst',
  author_description: 'Expert writer',
  author_avatar_url: null,
  published_at: new Date('2026-01-01T00:00:00Z'),
  updated_at: new Date('2026-01-02T00:00:00Z'),
  category_name: 'Finance',
  category_slug: 'finance',
  cover: null,
};

test('Requirement 1: Title and Description fallback hierarchy prioritizing blog_details_json.seo', () => {
  const post = {
    ...basePost,
    metadata_json: {
      seo_title: 'Meta SEO Title',
      title: 'Meta Title',
      meta_description: 'Meta SEO Description',
      description: 'Meta Description',
    },
    blog_details_json: {
      seo: {
        seo_title: 'CTR Optimized Title V1.1',
        meta_description: 'Search Snippet Description V1.1',
        primary_keyword: 'AEO Entity',
        secondary_keywords: ['semantic', 'geo context'],
      },
    },
  };

  const { metadata, structuredData } = postSeo(post);

  // Requirement 1 checks
  assert.equal(metadata.title, 'CTR Optimized Title V1.1');
  assert.equal(metadata.openGraph?.title, 'CTR Optimized Title V1.1');
  assert.equal(metadata.twitter?.title, 'CTR Optimized Title V1.1');

  assert.equal(metadata.description, 'Search Snippet Description V1.1');
  assert.equal(metadata.openGraph?.description, 'Search Snippet Description V1.1');
  assert.equal(metadata.twitter?.description, 'Search Snippet Description V1.1');

  // Requirement 3 checks
  assert.equal(structuredData.headline, 'CTR Optimized Title V1.1');
  assert.equal(structuredData.description, 'Search Snippet Description V1.1');
});

test('Requirement 1: Fallback to metadata_json.seo_title and meta_description when blog_details_json is null/empty', () => {
  const post = {
    ...basePost,
    metadata_json: {
      seo_title: 'Mirrored SEO Title',
      title: 'Legacy Meta Title',
      meta_description: 'Mirrored Meta Description',
      description: 'Legacy Meta Description',
    },
    blog_details_json: null,
  };

  const { metadata, structuredData } = postSeo(post);

  assert.equal(metadata.title, 'Mirrored SEO Title');
  assert.equal(metadata.description, 'Mirrored Meta Description');
  assert.equal(structuredData.headline, 'Mirrored SEO Title');
  assert.equal(structuredData.description, 'Mirrored Meta Description');
});

test('Requirement 1: Fallback to metadata_json.title and metadata_json.description when seo_title/meta_description absent', () => {
  const post = {
    ...basePost,
    metadata_json: {
      title: 'Metadata Fallback Title',
      description: 'Metadata Fallback Description',
    },
    blog_details_json: {},
  };

  const { metadata, structuredData } = postSeo(post);

  assert.equal(metadata.title, 'Metadata Fallback Title');
  assert.equal(metadata.description, 'Metadata Fallback Description');
  assert.equal(structuredData.headline, 'Metadata Fallback Title');
  assert.equal(structuredData.description, 'Metadata Fallback Description');
});

test('Requirement 4: Safety & Zero Regression - Fallback to post.title and post.excerpt when metadata is empty', () => {
  const post = {
    ...basePost,
    metadata_json: {},
    blog_details_json: undefined,
  };

  const { metadata, structuredData } = postSeo(post);

  assert.equal(metadata.title, 'Default Post Title');
  assert.equal(metadata.description, 'Default post excerpt for testing.');
  assert.equal(structuredData.headline, 'Default Post Title');
  assert.equal(structuredData.description, 'Default post excerpt for testing.');
  assert.equal(metadata.keywords, undefined);
  assert.equal(structuredData.keywords, undefined);
  assert.equal(structuredData.about, undefined);
});

test('Requirement 1: Handles whitespace and empty strings gracefully in hierarchy', () => {
  const post = {
    ...basePost,
    blog_details_json: {
      seo: {
        seo_title: '   ',
        meta_description: '',
      },
    },
    metadata_json: {
      seo_title: '   ',
      title: 'Valid Meta Title',
      meta_description: '   ',
      description: 'Valid Meta Description',
    },
  };

  const { metadata, structuredData } = postSeo(post);

  assert.equal(metadata.title, 'Valid Meta Title');
  assert.equal(metadata.description, 'Valid Meta Description');
  assert.equal(structuredData.headline, 'Valid Meta Title');
  assert.equal(structuredData.description, 'Valid Meta Description');
});

test('Requirement 2: Keywords combined, trimmed, and deduplicated', () => {
  const post = {
    ...basePost,
    blog_details_json: {
      seo: {
        primary_keyword: '  Cash Flow  ',
        secondary_keywords: [' cash flow ', 'BUDGETING', 'forecasting ', '  budgeting  ', ''],
      },
    },
  };

  const { metadata, structuredData } = postSeo(post);

  // Expect primary keyword first, then non-duplicate secondary keywords
  assert.deepEqual(metadata.keywords, ['Cash Flow', 'BUDGETING', 'forecasting']);
  assert.equal(structuredData.keywords, 'Cash Flow, BUDGETING, forecasting');
});

test('Requirement 2: Keywords extracted from mirrored metadata_json when blog_details_json not present', () => {
  const post = {
    ...basePost,
    metadata_json: {
      primary_keyword: 'Financial Freedom',
      secondary_keywords: ['investing', 'savings'],
    },
  };

  const { metadata, structuredData } = postSeo(post);

  assert.deepEqual(metadata.keywords, ['Financial Freedom', 'investing', 'savings']);
  assert.equal(structuredData.keywords, 'Financial Freedom, investing, savings');
  assert.deepEqual(structuredData.about, {
    '@type': 'Thing',
    name: 'Financial Freedom',
  });
});

test('Requirement 3: Schema.org JSON-LD contains entity relationship and headline/description', () => {
  const post = {
    ...basePost,
    blog_details_json: {
      seo: {
        seo_title: 'AEO Headline Test',
        meta_description: 'AEO Description Test',
        primary_keyword: 'Small Business Loans',
        secondary_keywords: ['SBA loans', 'interest rates'],
      },
    },
  };

  const { structuredData } = postSeo(post);

  assert.equal(structuredData['@type'], 'BlogPosting');
  assert.equal(structuredData.headline, 'AEO Headline Test');
  assert.equal(structuredData.description, 'AEO Description Test');
  assert.equal(structuredData.keywords, 'Small Business Loans, SBA loans, interest rates');
  assert.deepEqual(structuredData.about, {
    '@type': 'Thing',
    name: 'Small Business Loans',
  });

  const serialized = serializeJsonLd(structuredData);
  const parsed = JSON.parse(serialized);
  assert.equal(parsed.headline, 'AEO Headline Test');
  assert.deepEqual(parsed.about, {
    '@type': 'Thing',
    name: 'Small Business Loans',
  });
  assert.equal(parsed.keywords, 'Small Business Loans, SBA loans, interest rates');
});

test('Requirement 3: When primary_keyword is missing or empty, about entity is omitted', () => {
  const post = {
    ...basePost,
    blog_details_json: {
      seo: {
        primary_keyword: '   ',
        secondary_keywords: ['tag1', 'tag2'],
      },
    },
  };

  const { structuredData } = postSeo(post);
  assert.equal(structuredData.about, undefined);
  assert.equal(structuredData.keywords, 'tag1, tag2');
});
