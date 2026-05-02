"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { Four01kInputs } from '@/hooks/useFour01kCalculator';

interface Four01kSidebarProps {
  inputs: Four01kInputs;
  onUpdate: (newInputs: Partial<Four01kInputs>) => void;
}

export function Four01kSidebar({ inputs, onUpdate }: Four01kSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          401(k) Basics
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
          <CalculatorInput
            id="currentBalance"
            label="Current Balance ($)"
            value={inputs.currentBalance}
            onChange={(val) => onUpdate({ currentBalance: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="annualSalary"
            label="Annual Salary ($)"
            value={inputs.annualSalary}
            onChange={(val) => onUpdate({ annualSalary: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="contributionPercent"
            label="Your Contribution (%)"
            value={inputs.contributionPercent}
            onChange={(val) => onUpdate({ contributionPercent: Number(val) })}
            min={0}
            max={100}
            step={1}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-indigo-600 rounded-full" />
          Match & Growth
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="employerMatchPercent"
            label="Employer Match (%)"
            value={inputs.employerMatchPercent}
            onChange={(val) => onUpdate({ employerMatchPercent: Number(val) })}
            min={0}
            max={200}
            step={10}
          />
          <CalculatorInput
            id="employerMatchLimit"
            label="Match Limit (%)"
            value={inputs.employerMatchLimit}
            onChange={(val) => onUpdate({ employerMatchLimit: Number(val) })}
            min={0}
            max={100}
            step={1}
          />
          <CalculatorInput
            id="annualReturn"
            label="Expected Return (%)"
            value={inputs.annualReturn}
            onChange={(val) => onUpdate({ annualReturn: Number(val) })}
            min={0}
            step={0.5}
          />
          <CalculatorInput
            id="annualSalaryIncrease"
            label="Salary Increase (%)"
            value={inputs.annualSalaryIncrease}
            onChange={(val) => onUpdate({ annualSalaryIncrease: Number(val) })}
            min={0}
            step={0.5}
          />
        </div>
      </div>
    </div>
  );
}
