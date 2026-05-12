"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { CreditScoreLoanInputs } from '@/hooks/useCreditScoreLoanCalculator';
import { DollarSign, Calendar, BarChart3 } from 'lucide-react';

interface CreditScoreLoanSidebarProps {
  inputs: CreditScoreLoanInputs;
  onUpdate: (newInputs: Partial<CreditScoreLoanInputs>) => void;
}

const scoreRanges = [
  { value: '720-850', label: 'Excellent', subtitle: '720-850' },
  { value: '690-719', label: 'Good', subtitle: '690-719' },
  { value: '630-689', label: 'Fair', subtitle: '630-689' },
  { value: '300-629', label: 'Poor', subtitle: '300-629' },
];

export function CreditScoreLoanSidebar({ inputs, onUpdate }: CreditScoreLoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Credit Profile</h2>
        <p className="text-xs text-slate-500 font-medium">Your credit score determines your rate</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Credit Score Range
          </label>
          <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
            {scoreRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => onUpdate({ creditScoreRange: range.value })}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  inputs.creditScoreRange === range.value
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {range.label}
                <span className="block text-[9px] font-medium opacity-60">{range.subtitle}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">Desired Loan</h2>
            <p className="text-xs text-slate-500 font-medium">Amount and repayment term</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Loan Amount"
              value={inputs.loanAmount}
              onChange={(v) => onUpdate({ loanAmount: v })}
              icon={<DollarSign className="w-4 h-4" />}
              suffix="$"
              min={0}
            />
            <CalculatorInput
              label="Loan Term"
              value={inputs.loanTerm}
              onChange={(v) => onUpdate({ loanTerm: v })}
              icon={<Calendar className="w-4 h-4" />}
              suffix="mo"
              min={6}
              max={120}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Note:</strong> Improving your credit score by even 30-40 points can significantly lower your APR and save thousands in interest over the life of a loan.
        </p>
      </div>
    </aside>
  );
}
