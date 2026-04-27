import React from 'react';
import mortgageContent from '@/lib/data/mortgage-content.json';

export default function MortgageSEO() {
  const { title, introduction, sections, faqTitle, faqs } = mortgageContent;

  return (
    <div className="w-full my-16 bg-slate-50 border-slate-200">
      <div className="max-w-screen-xl mx-auto text-slate-800">
        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{title}</h2>
          
          <p className="text-base leading-relaxed mb-6 text-slate-600">
            {introduction}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-10">
            {sections.map((section) => (
              <div key={section.id}>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">
                  {section.id}. {section.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-4">{faqTitle}</h3>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-sm uppercase tracking-wide text-slate-900">{faq.question}</h4>
                <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
