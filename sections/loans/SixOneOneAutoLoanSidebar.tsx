"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { SixOneOneAutoLoanInputs } from '@/hooks/useSixOneOneAutoLoan';

interface SixOneOneAutoLoanSidebarProps {
  inputs: SixOneOneAutoLoanInputs;
  onUpdate: (newInputs: Partial<SixOneOneAutoLoanInputs>) => void;
}

export function SixOneOneAutoLoanSidebar({ inputs, onUpdate }: SixOneOneAutoLoanSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Vehicle Details
        </h3>
        <div className="space-y-4">
          <div className="flex flex-col mb-4">
            <label htmlFor="carCondition" className="text-sm font-medium text-slate-700 mb-1">
              Vehicle Condition
            </label>
            <select
              id="carCondition"
              value={inputs.carCondition}
              onChange={(e) => onUpdate({ carCondition: e.target.value as 'new' | 'used' })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
            >
              <option value="new">New Car (Est. 12.5% APR)</option>
              <option value="used">Used Car (Est. 18.5% APR)</option>
            </select>
          </div>

          <CalculatorInput
            id="carPrice"
            label="Vehicle Price ($)"
            value={inputs.carPrice}
            onChange={(val) => onUpdate({ carPrice: Number(val) })}
            min={0}
            step={500}
          />
          <CalculatorInput
            id="downPayment"
            label="Down Payment ($)"
            value={inputs.downPayment}
            onChange={(val) => onUpdate({ downPayment: Number(val) })}
            min={0}
            step={100}
          />
          <CalculatorInput
            id="tradeInValue"
            label="Trade-In Value ($)"
            value={inputs.tradeInValue}
            onChange={(val) => onUpdate({ tradeInValue: Number(val) })}
            min={0}
            step={100}
          />
          <CalculatorInput
            id="loanTerm"
            label="Loan Term (Months)"
            value={inputs.loanTerm}
            onChange={(val) => onUpdate({ loanTerm: Number(val) })}
            min={12}
            max={96}
            step={12}
          />
        </div>
      </div>
    </div>
  );
}
