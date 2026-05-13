"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { CreditScoreLoanResults } from '@/hooks/useCreditScoreLoanCalculator';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface CreditScoreLoanResultsViewProps {
  results: CreditScoreLoanResults;
}

export function CreditScoreLoanResultsView({ results }: CreditScoreLoanResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Estimated APR"
          value={`${results.estimatedAPR.toFixed(1)}%`}
          description={results.approvalOdds}
          highlight
        />
        <ResultCard
          title="Monthly Payment"
          value={`$${results.monthlyPayment.toFixed(2)}`}
          description="Fixed monthly installment"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Interest & Approval</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Interest</p>
            <p className="text-2xl font-black text-red-600">
              ${results.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Cost of borrowing for your score</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Approval Status</p>
            <p className={`text-2xl font-black ${results.oddsColor}`}>
              {results.approvalOdds.split(' - ')[0]}
            </p>
            <p className="text-xs text-slate-500 font-medium">Based on 2026 market tiers</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
        <h3 className="font-black text-emerald-900 mb-2 uppercase tracking-tight text-sm">Improve Your Rate</h3>
        <p className="text-sm text-emerald-800 leading-relaxed font-medium">
          Lenders in 2026 are highly sensitive to credit tiers. Moving your score up just one band (e.g., from Fair to Good) could lower your APR by 4-6%, saving you thousands in interest over the life of a typical personal loan.
        </p>
      </div>
      <AffiliateRecommendation category="credit-score" />
    </div>
  );
}
