"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { DebtConsolidationInputs } from '@/hooks/useDebtConsolidation';
import { CreditCard, Percent, DollarSign, TrendingDown, Calendar } from 'lucide-react';

interface DebtConsolidationSidebarProps {
  inputs: DebtConsolidationInputs;
  onUpdate: (newInputs: Partial<DebtConsolidationInputs>) => void;
}

export function DebtConsolidationSidebar({ inputs, onUpdate }: DebtConsolidationSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Current Debt</h2>
        <p className="text-xs text-slate-500 font-medium">Your existing debt details</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Total Debt"
          value={inputs.totalDebt}
          onChange={(v) => onUpdate({ totalDebt: v })}
          icon={<CreditCard className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Average APR"
          value={inputs.currentAPR}
          onChange={(v) => onUpdate({ currentAPR: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="Current Monthly Payment"
          value={inputs.currentMonthlyPayment}
          onChange={(v) => onUpdate({ currentMonthlyPayment: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">New Consolidation Loan</h2>
            <p className="text-xs text-slate-500 font-medium">Offer details</p>
          </div>

          <CalculatorInput
            label="New Loan APR"
            value={inputs.newLoanAPR}
            onChange={(v) => onUpdate({ newLoanAPR: v })}
            icon={<TrendingDown className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
          />
          <CalculatorInput
            label="Loan Term"
            value={inputs.newLoanTerm}
            onChange={(v) => onUpdate({ newLoanTerm: v })}
            icon={<Calendar className="w-4 h-4" />}
            suffix="mo"
            min={12}
            max={120}
          />
        </div>
      </div>

      <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
        <p className="text-xs text-emerald-700 leading-relaxed font-medium">
          <strong>Tip:</strong> Consolidating high-APR debt into a lower-rate loan can save hundreds in interest and simplify your monthly payments.
        </p>
      </div>
    </aside>
  );
}
