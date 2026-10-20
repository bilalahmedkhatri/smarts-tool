import React from 'react';
import legalContent from '@/lib/data/legal-content.json';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using the SmartTools website and calculators.',
};

export default function TermsPage() {
  const { terms, metadata } = legalContent;

  return (
    <article className="prose prose-slate max-w-none">
      <div className="mb-12 border-b border-slate-100 pb-8">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
          {terms.title}
        </h1>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
          Last Updated: {metadata.lastUpdated}
        </p>
      </div>

      <div className="space-y-12">
        {terms.sections.map((section) => (
          <section key={section._id}>
            <h2 className="text-xl font-black text-slate-800 mb-4">{section.title}</h2>
            <p className="text-slate-600 leading-relaxed">{section.content}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
