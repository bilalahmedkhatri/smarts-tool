"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { SixOneOneAutoLoanResults } from '@/hooks/useSixOneOneAutoLoan';

interface SixOneOneAutoLoanResultsViewProps {
  results: SixOneOneAutoLoanResults;
}

export function SixOneOneAutoLoanResultsView({ results }: SixOneOneAutoLoanResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Monthly Payment"
          value={`$${results.monthlyPayment.toFixed(2)}`}
          description={`At ~${results.estimatedAPR}% APR`}
          highlight
        />
        <ResultCard
          title="Total Cost of Car"
          value={`$${results.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description="Price + Total Interest"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Loan Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Loan Amount</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Interest Paid</p>
            <p className="text-2xl font-black text-red-600">
              ${results.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Estimated APR</p>
            <p className="text-2xl font-black text-blue-600">
              {results.estimatedAPR}%
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-yellow-50 p-6 rounded-3xl border border-yellow-100">
        <h3 className="font-black text-yellow-900 mb-2 uppercase tracking-tight text-sm flex items-center gap-2">
           <div className="w-1.5 h-4 bg-yellow-600 rounded-full" />
           Subprime Tier Note
        </h3>
        <p className="text-sm text-yellow-800 leading-relaxed font-medium">
          With a 611 credit score, you're in the subprime bracket. While rates are higher, consistent on-time payments on this loan can help boost your score into the "Prime" tier (661+) over time, qualifying you for much lower rates in the future.
        </p>
      </div>
    </div>
  );
}
