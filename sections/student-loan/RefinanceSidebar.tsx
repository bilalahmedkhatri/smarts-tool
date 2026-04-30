"use client";

import { RefinanceInputs } from '../../lib/student-loan-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { DollarSign, Percent, Calendar, RefreshCcw } from 'lucide-react';

interface RefinanceSidebarProps {
  inputs: RefinanceInputs;
  onUpdate: (updates: Partial<RefinanceInputs>) => void;
}

export function RefinanceSidebar({ inputs, onUpdate }: RefinanceSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Current Loan</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your existing loan details</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Current Balance"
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
          label="Remaining Months"
          value={inputs.remainingTermMonths}
          onChange={(v) => onUpdate({ remainingTermMonths: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="mos"
          min={1}
          max={360}
        />

        <div className="pt-4 border-t border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 mb-1">New Loan</h2>
          <p className="text-xs text-slate-500 font-medium">Enter your refinancing offer</p>
        </div>

        <CalculatorInput
          label="New Interest Rate"
          value={inputs.newRate}
          onChange={(v) => onUpdate({ newRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="New Loan Term"
          value={inputs.newTermYears}
          onChange={(v) => onUpdate({ newTermYears: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="years"
          min={1}
          max={30}
        />
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed flex gap-2">
          <RefreshCcw className="w-4 h-4 shrink-0 mt-0.5" />
          <span>Comparing your old debt with a potential new loan to find your savings.</span>
        </p>
      </div>
    </aside>
  );
}
