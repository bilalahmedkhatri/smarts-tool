"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { DividendResults } from '@/hooks/useDividendCalculator';

interface DividendResultsViewProps {
  results: DividendResults;
  years: number;
}

export function DividendResultsView({ results, years }: DividendResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Final Portfolio Value"
          value={`$${results.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description={`After ${years} years of growth`}
          highlight
        />
        <ResultCard
          title="Annual Dividend Income"
          value={`$${results.finalAnnualDividend.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description="Projected yearly cash flow"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Cumulative Performance</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Principal Invested</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalContributions.toLocaleString()}
            </p>
            <p className="text-xs text-slate-500 font-medium">Initial + Annual additions</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Dividends Earned</p>
            <p className="text-2xl font-black text-emerald-600">
              ${results.totalDividends.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Wealth generated from yields</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight text-sm flex items-center gap-2">
           <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
           The DRIP Advantage
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          By reinvesting your dividends, you're buying more shares which in turn produce more dividends. This "snowball effect" is one of the most reliable ways to build massive long-term wealth in the stock market.
        </p>
      </div>
    </div>
  );
}
