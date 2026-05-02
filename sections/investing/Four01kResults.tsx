"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { Four01kResults, Four01kInputs } from '@/hooks/useFour01kCalculator';

interface Four01kResultsViewProps {
  results: Four01kResults;
  inputs: Four01kInputs;
}

export function Four01kResultsView({ results, inputs }: Four01kResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Balance at Retirement"
          value={`$${results.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description={`Projected nest egg at age ${inputs.retirementAge}`}
          highlight
        />
        <ResultCard
          title="Estimated Annual Growth"
          value={`${inputs.annualReturn}%`}
          description="Average market return rate"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Cumulative Totals</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Contributions</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalMyContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Saved from your paychecks</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Employer Match</p>
            <p className="text-2xl font-black text-blue-600">
              ${results.totalEmployerContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">"Free" money from employer</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Growth</p>
            <p className="text-2xl font-black text-emerald-600">
              ${results.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Earnings from investments</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight">Pro Retirement Tip</h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          Getting your full employer match is a <strong>guaranteed return</strong> on your money. Always aim to contribute at least enough to reach the match limit—it's one of the fastest ways to build wealth.
        </p>
      </div>
    </div>
  );
}
