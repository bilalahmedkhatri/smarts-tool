"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { PersonalLoanInputs } from '@/hooks/usePersonalLoanCalculator';

interface PersonalLoanSidebarProps {
  inputs: PersonalLoanInputs;
  onUpdate: (newInputs: Partial<PersonalLoanInputs>) => void;
}

export function PersonalLoanSidebar({ inputs, onUpdate }: PersonalLoanSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Loan Details
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="loanAmount"
            label="Loan Amount ($)"
            value={inputs.loanAmount}
            onChange={(val) => onUpdate({ loanAmount: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="interestRate"
            label="Interest Rate (APR %)"
            value={inputs.interestRate}
            onChange={(val) => onUpdate({ interestRate: Number(val) })}
            min={0}
            step={0.5}
          />
          <CalculatorInput
            id="loanTerm"
            label="Loan Term (Months)"
            value={inputs.loanTerm}
            onChange={(val) => onUpdate({ loanTerm: Number(val) })}
            min={6}
            max={120}
            step={6}
          />
        </div>
      </div>
    </div>
  );
}
