"use client";

import { RefinanceInputsAdvanced } from '../../lib/refinance-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { DollarSign, Percent, Calendar, History, RefreshCcw } from 'lucide-react';

interface RefinanceSidebarProps {
  inputs: RefinanceInputsAdvanced;
  onUpdate: (updates: Partial<RefinanceInputsAdvanced>) => void;
}

export function RefinanceSidebar({ inputs, onUpdate }: RefinanceSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Current Mortgage</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your existing loan details</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Remaining Balance"
          value={inputs.currentBalance}
          onChange={(v) => onUpdate({ currentBalance: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Current Interest Rate"
          value={inputs.currentRate}
          onChange={(v) => onUpdate({ currentRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="Current Monthly Payment"
          value={inputs.currentPayment}
          onChange={(v) => onUpdate({ currentPayment: v })}
          suffix="$"
          min={0}
          helpText="Principal & Interest only"
        />

        <CalculatorInput
          label="Remaining Months"
          value={inputs.remainingMonths}
          onChange={(v) => onUpdate({ remainingMonths: v })}
          icon={<History className="w-4 h-4" />}
          suffix="mos"
          min={1}
          max={360}
        />

        <div className="pt-4 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-1">New Loan Details</h2>
          <p className="text-xs text-slate-500 font-medium">Enter your refinancing offer</p>
        </div>

        <CalculatorInput
          label="New Interest Rate"
          value={inputs.newRate}
          onChange={(v) => onUpdate({ newRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.01"
          min={0}
        />

        <CalculatorInput
          label="New Loan Term"
          value={inputs.newTermYears}
          onChange={(v) => onUpdate({ newTermYears: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="years"
          min={1}
          max={40}
        />

        <CalculatorInput
          label="Refinancing Costs"
          value={inputs.refiCosts}
          onChange={(v) => onUpdate({ refiCosts: v })}
          icon={<RefreshCcw className="w-4 h-4" />}
          suffix="$"
          min={0}
          helpText="Total closing costs and fees"
        />
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed">
          <strong>Break-even:</strong> This tells you how many months it takes for your savings to cover the cost of refinancing.
        </p>
      </div>
    </aside>
  );
}
