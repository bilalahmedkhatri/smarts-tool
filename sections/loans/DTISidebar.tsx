"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { DTIInputs } from '@/hooks/useDebtToIncomeCalculator';

interface DTISidebarProps {
  inputs: DTIInputs;
  onUpdate: (newInputs: Partial<DTIInputs>) => void;
}

export function DTISidebar({ inputs, onUpdate }: DTISidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Monthly Income
        </h3>
        <CalculatorInput
          id="grossIncome"
          label="Gross Monthly Income ($)"
          value={inputs.grossIncome}
          onChange={(val) => onUpdate({ grossIncome: Number(val) })}
          min={1}
          step={100}
        />
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-red-600 rounded-full" />
          Current Monthly Debts
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="rentMortgage"
            label="Rent / Mortgage ($)"
            value={inputs.rentMortgage}
            onChange={(val) => onUpdate({ rentMortgage: Number(val) })}
            min={0}
            step={50}
          />
          <CalculatorInput
            id="autoLoans"
            label="Auto Loans ($)"
            value={inputs.autoLoans}
            onChange={(val) => onUpdate({ autoLoans: Number(val) })}
            min={0}
            step={50}
          />
          <CalculatorInput
            id="studentLoans"
            label="Student Loans ($)"
            value={inputs.studentLoans}
            onChange={(val) => onUpdate({ studentLoans: Number(val) })}
            min={0}
            step={50}
          />
          <CalculatorInput
            id="creditCards"
            label="Credit Card Minimums ($)"
            value={inputs.creditCards}
            onChange={(val) => onUpdate({ creditCards: Number(val) })}
            min={0}
            step={25}
          />
          <CalculatorInput
            id="otherDebt"
            label="Other Obligations ($)"
            value={inputs.otherDebt}
            onChange={(val) => onUpdate({ otherDebt: Number(val) })}
            min={0}
            step={50}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Scenario Planning
        </h3>
        <CalculatorInput
          id="proposedNewDebt"
          label="New Loan Payment ($)"
          value={inputs.proposedNewDebt}
          onChange={(val) => onUpdate({ proposedNewDebt: Number(val) })}
          min={0}
          step={50}
        />
      </div>
    </div>
  );
}
