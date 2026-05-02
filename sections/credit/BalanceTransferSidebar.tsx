"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { BalanceTransferInputs } from '@/hooks/useBalanceTransferCalculator';

interface BalanceTransferSidebarProps {
  inputs: BalanceTransferInputs;
  onUpdate: (newInputs: Partial<BalanceTransferInputs>) => void;
}

export function BalanceTransferSidebar({ inputs, onUpdate }: BalanceTransferSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-red-600 rounded-full" />
          Current Card
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="balance"
            label="Current Balance ($)"
            value={inputs.balance}
            onChange={(val) => onUpdate({ balance: Number(val) })}
            min={0}
            step={100}
          />
          <CalculatorInput
            id="currentAPR"
            label="Interest Rate (APR %)"
            value={inputs.currentAPR}
            onChange={(val) => onUpdate({ currentAPR: Number(val) })}
            min={0}
            step={0.1}
          />
          <CalculatorInput
            id="monthlyPayment"
            label="Monthly Payment ($)"
            value={inputs.monthlyPayment}
            onChange={(val) => onUpdate({ monthlyPayment: Number(val) })}
            min={0}
            step={10}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          New Transfer Offer
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="transferFeePercent"
            label="Transfer Fee (%)"
            value={inputs.transferFeePercent}
            onChange={(val) => onUpdate({ transferFeePercent: Number(val) })}
            min={0}
            step={0.5}
          />
          <CalculatorInput
            id="promoAPR"
            label="Promotional APR (%)"
            value={inputs.promoAPR}
            onChange={(val) => onUpdate({ promoAPR: Number(val) })}
            min={0}
            step={0.1}
          />
          <CalculatorInput
            id="promoMonths"
            label="Promo Period (Months)"
            value={inputs.promoMonths}
            onChange={(val) => onUpdate({ promoMonths: Number(val) })}
            min={0}
            step={1}
          />
          <CalculatorInput
            id="postPromoAPR"
            label="Post-Promo APR (%)"
            value={inputs.postPromoAPR}
            onChange={(val) => onUpdate({ postPromoAPR: Number(val) })}
            min={0}
            step={0.1}
          />
        </div>
      </div>
    </div>
  );
}
