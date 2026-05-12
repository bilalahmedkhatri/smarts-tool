"use client";

import { AutoLoanInputs } from '../../lib/auto-loan-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { DollarSign, Percent, Calendar, Car, ArrowRightLeft } from 'lucide-react';

interface AutoLoanSidebarProps {
  inputs: AutoLoanInputs;
  onUpdate: (updates: Partial<AutoLoanInputs>) => void;
}

export function AutoLoanSidebar({ inputs, onUpdate }: AutoLoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Vehicle Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter price and loan terms</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Vehicle Price"
          value={inputs.vehiclePrice}
          onChange={(v) => onUpdate({ vehiclePrice: v })}
          icon={<Car className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Down Payment"
          value={inputs.downPayment}
          onChange={(v) => onUpdate({ downPayment: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="pt-4 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Trade-in Info</p>
          <div className="space-y-4">
            <CalculatorInput
              label="Trade-in Value"
              value={inputs.tradeInValue}
              onChange={(v) => onUpdate({ tradeInValue: v })}
              icon={<ArrowRightLeft className="w-4 h-4" />}
              suffix="$"
              min={0}
            />
            <CalculatorInput
              label="Amount Owed on Trade"
              value={inputs.amountOwedOnTrade}
              onChange={(v) => onUpdate({ amountOwedOnTrade: v })}
              suffix="$"
              min={0}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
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
            value={inputs.loanTermMonths}
            onChange={(v) => onUpdate({ loanTermMonths: v })}
            icon={<Calendar className="w-4 h-4" />}
            suffix="mos"
            min={1}
            max={120}
          />

          <CalculatorInput
            label="Sales Tax Rate"
            value={inputs.salesTaxRate}
            onChange={(v) => onUpdate({ salesTaxRate: v })}
            suffix="%"
            step="0.01"
            min={0}
          />
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed">
          <strong>Tip:</strong> Aim for a 20% down payment to avoid being "upside down" on your car loan.
        </p>
      </div>
    </aside>
  );
}
