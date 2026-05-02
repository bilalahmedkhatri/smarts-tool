"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { RothIraResults } from '@/hooks/useRothIraCalculator';

interface RothIraResultsViewProps {
  results: RothIraResults;
  retirementAge: number;
}

export function RothIraResultsView({ results, retirementAge }: RothIraResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Tax-Free Nest Egg"
          value={`$${results.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description={`At your retirement age of ${retirementAge}`}
          highlight
        />
        <ResultCard
          title="Years of Growth"
          value={`${results.years}`}
          description="Your total investment horizon"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Performance Projection</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Contributions</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.totalContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Your out-of-pocket savings</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Tax-Free Growth</p>
            <p className="text-2xl font-black text-emerald-600">
              ${results.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-slate-500 font-medium">Pure investment earnings</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight text-sm">The Roth Benefit</h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          The best part about a Roth IRA is that all <strong>${results.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> in earnings will be 100% tax-free when you withdraw them in retirement.
        </p>
      </div>
    </div>
  );
}
