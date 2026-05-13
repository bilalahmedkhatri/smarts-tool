"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { RothIraInputs } from '@/hooks/useRothIraCalculator';
import { User, Calendar, PiggyBank, DollarSign, TrendingUp } from 'lucide-react';

interface RothIraSidebarProps {
  inputs: RothIraInputs;
  onUpdate: (newInputs: Partial<RothIraInputs>) => void;
}

export function RothIraSidebar({ inputs, onUpdate }: RothIraSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Investor Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your age, savings, and contribution plan</p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Current Age"
            value={inputs.currentAge}
            onChange={(v) => onUpdate({ currentAge: v })}
            icon={<User className="w-4 h-4" />}
            min={18}
            max={100}
          />
          <CalculatorInput
            label="Retire at Age"
            value={inputs.retirementAge}
            onChange={(v) => onUpdate({ retirementAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={inputs.currentAge}
            max={100}
          />
        </div>

        <CalculatorInput
          label="Current Balance"
          value={inputs.currentBalance}
          onChange={(v) => onUpdate({ currentBalance: v })}
          icon={<PiggyBank className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Annual Contribution"
          value={inputs.annualContribution}
          onChange={(v) => onUpdate({ annualContribution: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Expected Return"
          value={inputs.annualReturn}
          onChange={(v) => onUpdate({ annualReturn: v })}
          icon={<TrendingUp className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Tax-Free Growth:</strong> Roth IRA contributions grow tax-free and withdrawals in retirement are 100% tax-free - including all earnings.
        </p>
      </div>
    </aside>
  );
}
