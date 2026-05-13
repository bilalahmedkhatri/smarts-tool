"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { PersonalLoanResults } from '@/hooks/usePersonalLoanCalculator';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface PersonalLoanResultsViewProps {
  results: PersonalLoanResults;
}

export function PersonalLoanResultsView({ results }: PersonalLoanResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Monthly Payment"
          value={`$${results.monthlyPayment.toFixed(2)}`}
          description="Fixed monthly installment"
          highlight
        />
        <ResultCard
          title="Total Repayment"
          value={`$${results.totalPaid.toFixed(2)}`}
          description="Principal + Total Interest"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Cost Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Interest Paid</p>
            <p className="text-2xl font-black text-red-600">
              ${results.totalInterest.toFixed(2)}
            </p>
            <p className="text-xs text-slate-500 font-medium">Cost of borrowing the principal</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Principal</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalPaid - results.totalInterest > 0 ? (results.totalPaid - results.totalInterest).toFixed(2) : "0.00"}
            </p>
            <p className="text-xs text-slate-500 font-medium">Original amount borrowed</p>
          </div>
        </div>
      </div>
      <AffiliateRecommendation category="personal-loan" />
    </div>
  );
}
