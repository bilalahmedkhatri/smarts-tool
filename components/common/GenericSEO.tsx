import React from 'react';

export interface SEOContent {
  _id?: string;
  title?: string;
  valueProposition?: string;
  keyFeatures?: string[];
  seo?: {
    _id?: string;
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    canonical: string;
  };
  educationalSections: {
    _id?: string;
    title: string;
    content: string;
  }[];
  proTips: {
    _id?: string;
    tag: string;
    text: string;
  }[];
  faqs: {
    _id?: string;
    question: string;
    answer: string;
  }[];
}

interface GenericSEOProps {
  content: SEOContent;
}

export default function GenericSEO({ content }: GenericSEOProps) {
  const { seo, educationalSections, proTips, faqs, keyFeatures } = content;

  const displayTitle = seo?.metaTitle?.split(' | ')[0] || content.title || "Financial Calculator";
  const displayDescription = seo?.metaDescription || content.valueProposition || "";

  return (
    <div className="mx-auto bg-white p-6 lg:p-12 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 mt-20 max-w-[800px]">
      <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 tracking-tight uppercase">
        {displayTitle}
      </h2>

      <p className="text-slate-500 mb-12 leading-relaxed text-lg font-medium max-w-4xl">
        {displayDescription}
      </p>

      {keyFeatures && keyFeatures.length > 0 && (
        <div className="mb-12 bg-blue-50/50 p-8 rounded-3xl border border-blue-100/50">
          <h4 className="text-blue-900 font-black mb-4 uppercase tracking-widest text-xs">Core Capabilities</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {educationalSections.map((section, index) => (
          <div key={section._id || index} className="bg-slate-50/50 p-8 rounded-3xl border border-slate-100 hover:border-blue-200 transition-colors group">
            <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-3">
              <span className="w-10 h-10 bg-white shadow-sm border border-slate-100 text-blue-600 rounded-xl flex items-center justify-center text-sm shrink-0 font-black">
                {String(index + 1).padStart(2, '0')}
              </span>
              {section.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 my-16">
        {proTips.map((tip, idx) => (
          <div key={tip._id || idx} className="bg-indigo-50/50 border border-indigo-100 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-600/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform" />
            <div className="relative">
              <h4 className="text-indigo-900 font-black mb-3 uppercase tracking-widest text-xs flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                Pro Tip: {tip.tag}
              </h4>
              <p className="text-indigo-800 text-base font-bold italic leading-relaxed">
                "{tip.text}"
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-12 border-t border-slate-100">
        <h3 className="text-2xl font-black text-slate-900 mb-10 uppercase tracking-tight flex items-center gap-3">
          Expert Q&A
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {faqs.map((faq, idx) => (
            <div key={faq._id || idx} className="space-y-3">
              <h4 className="font-black text-slate-900 text-lg leading-tight">{faq.question}</h4>
              <p className="text-slate-500 leading-relaxed text-sm font-medium">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
