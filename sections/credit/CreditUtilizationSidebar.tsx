"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { CreditUtilizationInputs } from '@/hooks/useCreditUtilizationCalculator';
import { CreditCard, BadgePercent } from 'lucide-react';

interface CreditUtilizationSidebarProps {
  inputs: CreditUtilizationInputs;
  onUpdate: (newInputs: Partial<CreditUtilizationInputs>) => void;
}

export function CreditUtilizationSidebar({ inputs, onUpdate }: CreditUtilizationSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Credit Lines</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your total balances and credit limits</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Total Balance"
          value={inputs.totalBalance}
          onChange={(v) => onUpdate({ totalBalance: v })}
          icon={<CreditCard className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Total Credit Limit"
          value={inputs.totalLimit}
          onChange={(v) => onUpdate({ totalLimit: v })}
          icon={<BadgePercent className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Target:</strong> Aim to keep your credit utilization below 30% for good scores, and below 10% for excellent scores.
        </p>
      </div>
    </aside>
  );
}
