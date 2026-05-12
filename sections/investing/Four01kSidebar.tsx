"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { Four01kInputs } from '@/hooks/useFour01kCalculator';
import { User, Calendar, PiggyBank, DollarSign, Percent, Building2, TrendingUp, ArrowUp } from 'lucide-react';

interface Four01kSidebarProps {
  inputs: Four01kInputs;
  onUpdate: (newInputs: Partial<Four01kInputs>) => void;
}

export function Four01kSidebar({ inputs, onUpdate }: Four01kSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">401(k) Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your current age, salary, and contribution plan</p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Current Age"
            value={inputs.currentAge}
            onChange={(v) => onUpdate({ currentAge: v })}
            icon={<User className="w-4 h-4" />}
            min={18}
            max={100}
          />
          <CalculatorInput
            label="Retire at Age"
            value={inputs.retirementAge}
            onChange={(v) => onUpdate({ retirementAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={inputs.currentAge}
            max={100}
          />
        </div>

        <CalculatorInput
          label="Current Balance"
          value={inputs.currentBalance}
          onChange={(v) => onUpdate({ currentBalance: v })}
          icon={<PiggyBank className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Annual Salary"
          value={inputs.annualSalary}
          onChange={(v) => onUpdate({ annualSalary: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Your Contribution"
          value={inputs.contributionPercent}
          onChange={(v) => onUpdate({ contributionPercent: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          min={0}
          max={100}
        />

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Employer Match"
              value={inputs.employerMatchPercent}
              onChange={(v) => onUpdate({ employerMatchPercent: v })}
              icon={<Building2 className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={200}
            />
            <CalculatorInput
              label="Match Limit"
              value={inputs.employerMatchLimit}
              onChange={(v) => onUpdate({ employerMatchLimit: v })}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={100}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Annual Return"
              value={inputs.annualReturn}
              onChange={(v) => onUpdate({ annualReturn: v })}
              icon={<TrendingUp className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
            <CalculatorInput
              label="Salary Increase"
              value={inputs.annualSalaryIncrease}
              onChange={(v) => onUpdate({ annualSalaryIncrease: v })}
              icon={<ArrowUp className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>Pro Tip:</strong> Always contribute enough to get the full employer match. It's a guaranteed 50-100% return on that portion of your contribution.
        </p>
      </div>
    </aside>
  );
}
