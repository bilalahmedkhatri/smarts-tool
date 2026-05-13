"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { CreditUtilizationResults } from '@/hooks/useCreditUtilizationCalculator';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface CreditUtilizationResultsViewProps {
  results: CreditUtilizationResults;
}

export function CreditUtilizationResultsView({ results }: CreditUtilizationResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Utilization Ratio"
          value={`${results.ratio.toFixed(1)}%`}
          description={<span className={results.statusColor}>Impact: {results.status}</span>}
          highlight
        />
        <ResultCard
          title="Credit Impact"
          value={results.status}
          description="How bureaus view your usage"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Target Balances for Better Scores</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">To hit "Good" (Under 30%)</p>
            <p className="text-2xl font-black text-blue-600">
              Max ${results.target30.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Industry standard threshold</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">To hit "Excellent" (Under 10%)</p>
            <p className="text-2xl font-black text-emerald-600">
              Max ${results.target10.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Optimal for score boosting</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
        <h3 className="font-black text-indigo-900 mb-2 uppercase tracking-tight text-sm">Pro Tip: The Reporting Gap</h3>
        <p className="text-sm text-indigo-800 leading-relaxed font-medium">
          Credit card issuers typically report your balance once a month on your statement closing date. To lower your ratio, pay your bill <strong>before</strong> that date so the reported balance is as low as possible.
        </p>
      </div>
      <AffiliateRecommendation category="credit-card" />
    </div>
  );
}
