"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { BalanceTransferInputs } from '@/hooks/useBalanceTransferCalculator';
import { CreditCard, Percent, DollarSign, Calendar, TrendingUp } from 'lucide-react';

interface BalanceTransferSidebarProps {
  inputs: BalanceTransferInputs;
  onUpdate: (newInputs: Partial<BalanceTransferInputs>) => void;
}

export function BalanceTransferSidebar({ inputs, onUpdate }: BalanceTransferSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Current Card</h2>
        <p className="text-xs text-slate-500 font-medium">Your existing balance and terms</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Current Balance"
          value={inputs.balance}
          onChange={(v) => onUpdate({ balance: v })}
          icon={<CreditCard className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Current APR"
          value={inputs.currentAPR}
          onChange={(v) => onUpdate({ currentAPR: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="Monthly Payment"
          value={inputs.monthlyPayment}
          onChange={(v) => onUpdate({ monthlyPayment: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">New Transfer Offer</h2>
            <p className="text-xs text-slate-500 font-medium">Promotional terms on the new card</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Transfer Fee"
              value={inputs.transferFeePercent}
              onChange={(v) => onUpdate({ transferFeePercent: v })}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              step="0.5"
              min={0}
            />
            <CalculatorInput
              label="Promo APR"
              value={inputs.promoAPR}
              onChange={(v) => onUpdate({ promoAPR: v })}
              icon={<TrendingUp className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Promo Period"
              value={inputs.promoMonths}
              onChange={(v) => onUpdate({ promoMonths: v })}
              icon={<Calendar className="w-4 h-4" />}
              suffix="mo"
              min={0}
            />
            <CalculatorInput
              label="Post-Promo APR"
              value={inputs.postPromoAPR}
              onChange={(v) => onUpdate({ postPromoAPR: v })}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>Tip:</strong> A 0% APR balance transfer can save hundreds in interest, but watch for transfer fees and the post-promo interest rate.
        </p>
      </div>
    </aside>
  );
}
