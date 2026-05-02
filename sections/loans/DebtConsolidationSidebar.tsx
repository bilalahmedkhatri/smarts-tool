"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { DebtConsolidationInputs } from '@/hooks/useDebtConsolidation';

interface DebtConsolidationSidebarProps {
  inputs: DebtConsolidationInputs;
  onUpdate: (newInputs: Partial<DebtConsolidationInputs>) => void;
}

export function DebtConsolidationSidebar({ inputs, onUpdate }: DebtConsolidationSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-red-600 rounded-full" />
          Current Debt
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="totalDebt"
            label="Total Debt ($)"
            value={inputs.totalDebt}
            onChange={(val) => onUpdate({ totalDebt: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="currentAPR"
            label="Average APR (%)"
            value={inputs.currentAPR}
            onChange={(val) => onUpdate({ currentAPR: Number(val) })}
            min={0}
            step={0.1}
          />
          <CalculatorInput
            id="currentMonthlyPayment"
            label="Current Monthly Payment ($)"
            value={inputs.currentMonthlyPayment}
            onChange={(val) => onUpdate({ currentMonthlyPayment: Number(val) })}
            min={0}
            step={50}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          New Consolidation Loan
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="newLoanAPR"
            label="New Loan APR (%)"
            value={inputs.newLoanAPR}
            onChange={(val) => onUpdate({ newLoanAPR: Number(val) })}
            min={0}
            step={0.1}
          />
          <CalculatorInput
            id="newLoanTerm"
            label="New Loan Term (Months)"
            value={inputs.newLoanTerm}
            onChange={(val) => onUpdate({ newLoanTerm: Number(val) })}
            min={12}
            max={120}
            step={12}
          />
        </div>
      </div>
    </div>
  );
}
