"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { RothIraInputs } from '@/hooks/useRothIraCalculator';

interface RothIraSidebarProps {
  inputs: RothIraInputs;
  onUpdate: (newInputs: Partial<RothIraInputs>) => void;
}

export function RothIraSidebar({ inputs, onUpdate }: RothIraSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Investor Details
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="currentAge"
            label="Current Age"
            value={inputs.currentAge}
            onChange={(val) => onUpdate({ currentAge: Number(val) })}
            min={18}
            max={100}
            step={1}
          />
          <CalculatorInput
            id="retirementAge"
            label="Retirement Age"
            value={inputs.retirementAge}
            onChange={(val) => onUpdate({ retirementAge: Number(val) })}
            min={inputs.currentAge}
            max={100}
            step={1}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Contributions
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="currentBalance"
            label="Current Balance ($)"
            value={inputs.currentBalance}
            onChange={(val) => onUpdate({ currentBalance: Number(val) })}
            min={0}
            step={500}
          />
          <CalculatorInput
            id="annualContribution"
            label="Annual Contribution ($)"
            value={inputs.annualContribution}
            onChange={(val) => onUpdate({ annualContribution: Number(val) })}
            min={0}
            max={8000}
            step={500}
          />
          <CalculatorInput
            id="annualReturn"
            label="Expected Return (%)"
            value={inputs.annualReturn}
            onChange={(val) => onUpdate({ annualReturn: Number(val) })}
            min={0}
            step={0.5}
          />
        </div>
      </div>
    </div>
  );
}
