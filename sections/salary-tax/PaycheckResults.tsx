"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { PaycheckResults } from '@/hooks/usePaycheckCalculator';

interface PaycheckResultsViewProps {
  results: PaycheckResults;
}

export function PaycheckResultsView({ results }: PaycheckResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="Take-Home Pay"
          value={`$${results.netPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          description="Estimated amount per paycheck"
          highlight
        />
        <ResultCard
          title="Annual Net Income"
          value={`$${results.netAnnualIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description="Your total yearly earnings after tax"
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Paycheck Deductions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gross Per Paycheck</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.grossPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Federal Withholding</p>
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
           2026 Tax Planning
        </h3>
        <p className="text-sm text-blue-800 leading-relaxed font-medium">
          With new 2026 standard deductions, your take-home pay may be higher than in previous years. Consider adjusting your 401(k) contributions or HSA savings to lower your taxable income further and boost your net wealth.
        </p>
      </div>
    </div>
  );
}
