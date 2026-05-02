"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { CreditScoreLoanInputs } from '@/hooks/useCreditScoreLoanCalculator';

interface CreditScoreLoanSidebarProps {
  inputs: CreditScoreLoanInputs;
  onUpdate: (newInputs: Partial<CreditScoreLoanInputs>) => void;
}

export function CreditScoreLoanSidebar({ inputs, onUpdate }: CreditScoreLoanSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Credit Profile
        </h3>
        <div className="flex flex-col">
          <label htmlFor="creditScoreRange" className="text-sm font-medium text-slate-700 mb-1">
            Estimated Credit Score
          </label>
          <select
            id="creditScoreRange"
            value={inputs.creditScoreRange}
            onChange={(e) => onUpdate({ creditScoreRange: e.target.value })}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800"
          >
            <option value="720-850">Excellent (720 - 850)</option>
            <option value="690-719">Good (690 - 719)</option>
            <option value="630-689">Fair (630 - 689)</option>
            <option value="300-629">Poor (300 - 629)</option>
          </select>
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Desired Loan
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="loanAmount"
            label="Loan Amount ($)"
            value={inputs.loanAmount}
            onChange={(val) => onUpdate({ loanAmount: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="loanTerm"
            label="Loan Term (Months)"
            value={inputs.loanTerm}
            onChange={(val) => onUpdate({ loanTerm: Number(val) })}
            min={6}
            max={120}
            step={6}
          />
        </div>
      </div>
    </div>
  );
}
