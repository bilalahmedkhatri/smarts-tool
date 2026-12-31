"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { CapitalGainsResults } from '@/hooks/useCapitalGainsCalculator';

interface CapitalGainsResultsViewProps {
  results: CapitalGainsResults;
}

export function CapitalGainsResultsView({ results }: CapitalGainsResultsViewProps) {
  if (results.totalGain <= 0) {
    return (
      <div className="p-8 bg-yellow-50 text-yellow-800 rounded-[32px] border border-yellow-100 flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl font-bold">!</div>
        <p className="font-bold uppercase tracking-widest text-xs">Break-even or Capital Loss</p>
        <p className="max-w-md text-sm leading-relaxed">
          You sold this asset at a loss or broke even. No capital gains tax is owed. You may be able to use this capital loss to offset other investment gains or up to $3,000 of ordinary income.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Estimated Tax Owed"
          value={`$${results.taxOwed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          description={`${results.taxYear} federal estimate · ${results.taxRateApplied}% effective rate`}
          highlight
        />
        <ResultCard
          title="Net Profit After Tax"
          value={`$${results.netProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          description="Your actual realized gain"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Gain Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Realized Gain</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalGain.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 font-medium">Sale Price - Cost Basis</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Effective Tax Rate on Gain</p>
            <p className="text-2xl font-black text-blue-600">
              {results.taxRateApplied}%
            </p>
            <p className="text-xs text-slate-500 font-medium">Based on {results.taxType}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight text-sm flex items-center gap-2">
           <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
           Scope and assumptions
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          Estimate for one ordinary investment sale, using federal taxable income after deductions, excluding the sale and other preferential-rate income. This does not include NIIT, state taxes, collectibles, depreciation recapture, home-sale exclusions, wash sales, other losses or credits. See IRS Topic 409 for details.
        </p>
        <a className="text-sm underline text-blue-800" href="https://www.irs.gov/taxtopics/tc409">IRS Topic 409: Capital Gains and Losses</a>
      </div>
    </div>
  );
}
