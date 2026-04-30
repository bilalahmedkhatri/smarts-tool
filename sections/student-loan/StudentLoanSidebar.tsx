"use client";

import { StudentLoanInputs } from '../../lib/student-loan-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { DollarSign, Percent, Calendar, PlusCircle } from 'lucide-react';

interface StudentLoanSidebarProps {
  inputs: StudentLoanInputs;
  onUpdate: (updates: Partial<StudentLoanInputs>) => void;
}

export function StudentLoanSidebar({ inputs, onUpdate }: StudentLoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Loan Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your student loan information</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Loan Amount"
          value={inputs.loanAmount}
          onChange={(v) => onUpdate({ loanAmount: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Interest Rate"
          value={inputs.interestRate}
          onChange={(v) => onUpdate({ interestRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="Loan Term"
          value={inputs.loanTermYears}
          onChange={(v) => onUpdate({ loanTermYears: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="years"
          min={1}
          max={50}
        />

        <CalculatorInput
          label="Extra Monthly Payment"
          value={inputs.extraPaymentMonthly}
          onChange={(v) => onUpdate({ extraPaymentMonthly: v })}
          icon={<PlusCircle className="w-4 h-4" />}
          suffix="$"
          min={0}
          helpText="Additional amount you pay each month"
        />
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed">
          <strong>Pro Tip:</strong> Even a small extra monthly payment can significantly reduce your total interest and payoff time.
        </p>
      </div>
    </aside>
  );
}
