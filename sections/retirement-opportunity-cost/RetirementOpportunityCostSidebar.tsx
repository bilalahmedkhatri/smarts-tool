"use client";

import { RetirementOpportunityCostInputs } from '../../lib/retirement-opportunity-cost-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { User, DollarSign, Percent, Calendar, HeartPulse } from 'lucide-react';

interface RetirementOpportunityCostSidebarProps {
  inputs: RetirementOpportunityCostInputs;
  onUpdate: (updates: Partial<RetirementOpportunityCostInputs>) => void;
}

export function RetirementOpportunityCostSidebar({ inputs, onUpdate }: RetirementOpportunityCostSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Retirement Details</h2>
        <p className="text-xs text-slate-500 font-medium">Set your claim ages and expected benefits</p>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Current Age"
            value={inputs.currentAge}
            onChange={(v) => onUpdate({ currentAge: v })}
            icon={<User className="w-4 h-4" />}
            min={18}
            max={70}
          />
          <CalculatorInput
            label="Life Expectancy"
            value={inputs.lifeExpectancy}
            onChange={(v) => onUpdate({ lifeExpectancy: v })}
            icon={<HeartPulse className="w-4 h-4" />}
            min={70}
            max={120}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Early Claim Age"
            value={inputs.earlyClaimAge}
            onChange={(v) => onUpdate({ earlyClaimAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={62}
            max={70}
          />
          <CalculatorInput
            label="Late Claim Age"
            value={inputs.lateClaimAge}
            onChange={(v) => onUpdate({ lateClaimAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={62}
            max={70}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Early Monthly Benefit"
            value={inputs.earlyBenefit}
            onChange={(v) => onUpdate({ earlyBenefit: v })}
            icon={<DollarSign className="w-4 h-4" />}
            suffix="/mo"
            min={0}
          />
          <CalculatorInput
            label="Late Monthly Benefit"
            value={inputs.lateBenefit}
            onChange={(v) => onUpdate({ lateBenefit: v })}
            icon={<DollarSign className="w-4 h-4" />}
            suffix="/mo"
            min={0}
          />
        </div>

        <CalculatorInput
          label="Market Return Rate (if invested)"
          value={inputs.marketReturnRate}
          onChange={(v) => onUpdate({ marketReturnRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
          max={30}
        />
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Pro Tip:</strong> Taking benefits early provides cash sooner, which can be invested to offset the higher payments of waiting.
        </p>
      </div>
    </aside>
  );
}
