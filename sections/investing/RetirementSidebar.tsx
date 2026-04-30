"use client";

import { RetirementInputs } from '../../lib/retirement-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { User, Calendar, PiggyBank, TrendingUp, ArrowDown } from 'lucide-react';

interface RetirementSidebarProps {
  inputs: RetirementInputs;
  onUpdate: (updates: Partial<RetirementInputs>) => void;
}

export function RetirementSidebar({ inputs, onUpdate }: RetirementSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Planning Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your retirement goals</p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex gap-4">
          <CalculatorInput
            label="Current Age"
            value={inputs.currentAge}
            onChange={(v) => onUpdate({ currentAge: v })}
            icon={<User className="w-4 h-4" />}
            min={1}
            max={100}
          />
          <CalculatorInput
            label="Retire at Age"
            value={inputs.retirementAge}
            onChange={(v) => onUpdate({ retirementAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={inputs.currentAge + 1}
            max={110}
          />
        </div>

        <CalculatorInput
          label="Current Savings"
          value={inputs.currentSavings}
          onChange={(v) => onUpdate({ currentSavings: v })}
          icon={<PiggyBank className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Monthly Contribution"
          value={inputs.monthlyContribution}
          onChange={(v) => onUpdate({ monthlyContribution: v })}
          icon={<TrendingUp className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="pt-4 border-t border-slate-100 space-y-4">
          <CalculatorInput
            label="Expected Annual Return"
            value={inputs.annualReturn}
            onChange={(v) => onUpdate({ annualReturn: v })}
            icon={<TrendingUp className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
          />
          <CalculatorInput
            label="Inflation Rate"
            value={inputs.inflationRate}
            onChange={(v) => onUpdate({ inflationRate: v })}
            icon={<ArrowDown className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
          />
        </div>
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed">
          <strong>Power of Compounding:</strong> Starting just 5 years earlier can nearly double your final nest egg.
        </p>
      </div>
    </aside>
  );
}
