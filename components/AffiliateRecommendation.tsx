"use client";

import { ExternalLink, Sparkles } from 'lucide-react';
import { OFFERS, AffiliateOffer } from '@/lib/affiliate-offers';

interface AffiliateRecommendationProps {
  category: string;
  title?: string;
}

export default function AffiliateRecommendation({ category, title }: AffiliateRecommendationProps) {
  const offers = OFFERS[category];

  if (!offers || offers.length === 0) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Sparkles className="w-4 h-4 text-blue-500" />
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          {title || 'Recommended Next Steps'}
        </h3>
        <span className="ml-auto text-[9px] font-bold text-slate-300 uppercase tracking-widest">
          Sponsored
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {offers.map((offer: AffiliateOffer) => (
          <a
            key={offer.name}
            href={offer.url}
            target="_blank"
            rel="sponsored nofollow"
            className="group block p-5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-blue-50 hover:border-blue-100 transition-all active:scale-[0.98]"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  offer.type === 'loan' ? 'bg-blue-500' :
                  offer.type === 'card' ? 'bg-emerald-500' :
                  offer.type === 'refi' ? 'bg-indigo-500' : 'bg-amber-500'
                }`} />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {offer.type === 'loan' ? 'Loan' :
                   offer.type === 'card' ? 'Credit Card' :
                   offer.type === 'refi' ? 'Refinance' : 'Brokerage'}
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>

            <h4 className="text-sm font-bold text-slate-900 mb-1">{offer.name}</h4>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">{offer.description}</p>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg group-hover:bg-blue-100 transition-colors">
              {offer.apr}
            </span>
          </a>
        ))}
      </div>

      <p className="mt-4 text-[10px] text-slate-300 font-medium text-center">
        We may earn a commission if you click through and apply. This helps us keep our tools free.
      </p>
    </div>
  );
}
