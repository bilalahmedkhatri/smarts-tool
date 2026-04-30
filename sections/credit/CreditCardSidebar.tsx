"use client";

import { CreditCardInputs } from '../../lib/credit-card-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { CreditCard, Percent, DollarSign } from 'lucide-react';

interface CreditCardSidebarProps {
  inputs: CreditCardInputs;
  onUpdate: (updates: Partial<CreditCardInputs>) => void;
}

export function CreditCardSidebar({ inputs, onUpdate }: CreditCardSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Card Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your balance and APR</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Card Balance"
          value={inputs.balance}
          onChange={(v) => onUpdate({ balance: v })}
          icon={<CreditCard className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Interest Rate (APR)"
          value={inputs.apr}
          onChange={(v) => onUpdate({ apr: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.01"
          min={0}
        />

        <CalculatorInput
          label="Monthly Payment"
          value={inputs.monthlyPayment}
          onChange={(v) => onUpdate({ monthlyPayment: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={1}
          helpText="How much you pay each month"
        />
      </div>

      <div className="mt-4 p-4 bg-amber-50 border border-amber-100 rounded-xl">
        <p className="text-xs text-amber-700 leading-relaxed">
          <strong>Note:</strong> If your monthly payment doesn't exceed your monthly interest, your balance will never decrease.
        </p>
      </div>
    </aside>
  );
}
