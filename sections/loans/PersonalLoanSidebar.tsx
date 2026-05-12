"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { PersonalLoanInputs } from '@/hooks/usePersonalLoanCalculator';
import { DollarSign, Percent, Calendar } from 'lucide-react';

interface PersonalLoanSidebarProps {
  inputs: PersonalLoanInputs;
  onUpdate: (newInputs: Partial<PersonalLoanInputs>) => void;
}

export function PersonalLoanSidebar({ inputs, onUpdate }: PersonalLoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Loan Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your loan amount, rate, and term</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Loan Amount"
          value={inputs.loanAmount}
          onChange={(v) => onUpdate({ loanAmount: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Interest Rate"
            value={inputs.interestRate}
            onChange={(v) => onUpdate({ interestRate: v })}
            icon={<Percent className="w-4 h-4" />}
            suffix="%"
            step="0.5"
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

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>Note:</strong> A lower interest rate and shorter loan term reduce total interest paid, but increase monthly payments.
        </p>
      </div>
    </aside>
  );
}
