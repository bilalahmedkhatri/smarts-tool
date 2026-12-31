"use client";

import { CompoundInterestInputs, CompoundingFrequency } from '../../lib/compound-interest-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { Wallet, PlusCircle, Percent, Calendar } from 'lucide-react';

interface CompoundInterestSidebarProps {
  inputs: CompoundInterestInputs;
  onUpdate: (updates: Partial<CompoundInterestInputs>) => void;
}

const frequencies: { value: CompoundingFrequency; label: string }[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'annually', label: 'Annually' },
];

export function CompoundInterestSidebar({ inputs, onUpdate }: CompoundInterestSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Investment Details</h2>
        <p className="text-xs text-slate-500 font-medium">Set your starting amount and savings plan</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Initial Investment"
          value={inputs.initialInvestment}
          onChange={(v) => onUpdate({ initialInvestment: v })}
          icon={<Wallet className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Monthly Contribution (end of month)"
          value={inputs.monthlyContribution}
          onChange={(v) => onUpdate({ monthlyContribution: v })}
          icon={<PlusCircle className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Nominal Annual Interest Rate"
            value={inputs.interestRate}
            onChange={(v) => onUpdate({ interestRate: v })}
            icon={<Percent className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
            max={100}
          />
          <CalculatorInput
            label="Years"
            value={inputs.years}
            onChange={(v) => onUpdate({ years: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={1}
            max={50}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Compounding Frequency
          </label>
          <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
            {frequencies.map((freq) => (
              <button
                key={freq.value}
                onClick={() => onUpdate({ compoundingFrequency: freq.value })}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  inputs.compoundingFrequency === freq.value
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {freq.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>Pro Tip:</strong> Deposits are made at each month end. For daily, quarterly and annual compounding, the calculator uses an equivalent monthly growth rate. Projections exclude taxes, fees and inflation.
        </p>
      </div>
    </aside>
  );
}
