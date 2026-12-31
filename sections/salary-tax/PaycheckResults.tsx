"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { PaycheckResults } from '@/hooks/usePaycheckCalculator';

interface PaycheckResultsViewProps {
  results: PaycheckResults;
  taxYear: 2026 | 2027;
}

export function PaycheckResultsView({ results, taxYear }: PaycheckResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Estimated Federal-Only Take-Home Pay"
          value={`$${results.netPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          description="Per paycheck, before state/local taxes and other deductions"
          highlight
        />
        <ResultCard
          title="Annual Net Income"
          value={`$${results.netAnnualIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description="Annual income after estimated federal income tax and FICA"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Paycheck Deductions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gross Per Paycheck</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.grossPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Federal Income Tax Estimate</p>
            <p className="text-2xl font-black text-red-600">
              -${results.federalTaxPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">FICA (SS + Medicare)</p>
            <p className="text-2xl font-black text-red-600">
              -${results.ficaPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <h3 className="font-black text-blue-900 mb-2 uppercase tracking-tight text-sm flex items-center gap-2">
           <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
           {taxYear} Tax Planning
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          This is annual federal income tax and FICA liability divided by your selected pay periods, not a payroll withholding calculation. Use a state calculator where available for a separate state estimate.
        </p>
      </div>
    </div>
  );
}
