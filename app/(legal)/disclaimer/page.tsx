import React from 'react';
import legalContent from '@/lib/data/legal-content.json';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/disclaimer' },
  title: 'Disclaimers',
  description: 'Important legal disclaimers regarding the accuracy and use of our financial and health calculators.',
};

export default function DisclaimerPage() {
  const { disclaimer, metadata } = legalContent;

  return (
    <article className="prose prose-slate max-w-none">
      <div className="mb-12 border-b border-slate-100 pb-8">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
          {disclaimer.title}
        </h1>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
          Last Updated: {metadata.lastUpdated}
        </p>
      </div>

      <div className="space-y-12">
        {disclaimer.sections.map((section) => (
          <section key={section._id} className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <h2 className="text-xl font-black text-slate-800 mb-4">{section.title}</h2>
            <p className="text-slate-600 leading-relaxed italic">{section.content}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
