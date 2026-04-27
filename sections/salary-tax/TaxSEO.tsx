import React from 'react';
import taxContent from '@/lib/data/tax-content.json';

export default function TaxSEO() {
  const { title, introduction, educationalSections, proTips, faqs } = taxContent;

  return (
    <div className="prose prose-slate max-w-none bg-white p-8 lg:p-12 rounded-2xl border border-slate-200 shadow-sm mt-12">
      <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">{title}</h2>

      <p className="text-slate-600 mb-10 leading-relaxed text-lg italic">
        {introduction}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {educationalSections.map((section, index) => (
          <div key={index} className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-blue-700 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-xs">
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-10">
        {proTips.map((tip, index) => (
          <div key={index} className="bg-indigo-50 border-l-4 border-indigo-600 p-6">
            <h4 className="text-indigo-900 font-bold mb-2">Pro Tip: {tip.tag}</h4>
            <p className="text-indigo-800 text-sm italic">
              "{tip.text}"
            </p>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-2">Frequently Asked Questions</h3>
      <div className="space-y-8">
        {faqs.map((faq, index) => (
          <div key={index}>
            <h4 className="font-bold text-slate-800 text-lg mb-2">{faq.question}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
