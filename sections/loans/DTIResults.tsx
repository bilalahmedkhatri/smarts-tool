"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { DTIResults } from '@/hooks/useDebtToIncomeCalculator';

interface DTIResultsViewProps {
  results: DTIResults;
}

export function DTIResultsView({ results }: DTIResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Current DTI Ratio"
          value={`${results.currentDTI.toFixed(1)}%`}
          description={<span className={results.currentStatus.color}>{results.currentStatus.text}</span>}
          highlight
        />
        <ResultCard
          title="Borrowing Power"
          value={`$${results.remainingBorrowingPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo`}
          description="Available for new debt (to 43%)"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Monthly Debt Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Monthly Debt</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalCurrentDebt.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 font-medium">Your current commitments</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">43% DTI Limit</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.maxDebt43.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Standard lender threshold</p>
          </div>
          {results.totalFutureDebt > results.totalCurrentDebt && (
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Future DTI</p>
              <p className={`text-2xl font-black ${results.futureStatus.color}`}>
                {results.futureDTI.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500 font-medium">With proposed new debt</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight text-sm flex items-center gap-2">
           <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
           Mortgage Qualification Tip
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          Most mortgage lenders look for a "Front-End" DTI (housing only) of 28% and a "Back-End" DTI (all debt) of 36% to 43%. If your ratio is above 43%, you may need to pay down credit card balances or car loans to qualify for a home.
        </p>
      </div>
    </div>
  );
}
