import React from 'react';

interface ArticleSchemaProps {
  title: string;
  description: string;
  url: string;
  authorName: string;
  authorUrl?: string;
  datePublished?: string;
  dateModified?: string;
}

export default function ArticleSchema({
  title,
  description,
  url,
  authorName,
  authorUrl,
  datePublished,
  dateModified,
}: ArticleSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "url": `https://www.e-sahulat.com${url}`,
    "author": {
      "@type": "Person",
      "name": authorName,
      ...(authorUrl ? { "url": authorUrl } : {})
    },
    "publisher": {
      "@type": "Organization",
      "name": "SmartTools by E-Sahulat",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.e-sahulat.com/logo.svg"
      }
    },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
