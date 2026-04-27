"use client";

import { InvestmentInputs } from '../../lib/investment-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { Wallet, PlusCircle, Calendar, TrendingUp } from 'lucide-react';

interface InvestmentSidebarProps {
  inputs: InvestmentInputs;
  onUpdate: (updates: Partial<InvestmentInputs>) => void;
}

export function InvestmentSidebar({ inputs, onUpdate }: InvestmentSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Investment Strategy</h2>
        <p className="text-xs text-slate-500 font-medium">Define your savings and growth goals</p>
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
          label="Monthly Contribution"
          value={inputs.monthlyContribution}
          onChange={(v) => onUpdate({ monthlyContribution: v })}
          icon={<PlusCircle className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Years"
            value={inputs.years}
            onChange={(v) => onUpdate({ years: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={1}
            max={50}
          />
          <CalculatorInput
            label="Return Rate"
            value={inputs.expectedReturn}
            onChange={(v) => onUpdate({ expectedReturn: v })}
            icon={<TrendingUp className="w-4 h-4" />}
            suffix="%"
            step="0.1"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Compounding
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onUpdate({ compoundingFrequency: 'monthly' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                inputs.compoundingFrequency === 'monthly'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => onUpdate({ compoundingFrequency: 'annually' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                inputs.compoundingFrequency === 'annually'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Annually
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
        <p className="text-xs text-emerald-700 leading-relaxed font-medium">
          <strong>Tip:</strong> Even small monthly contributions can lead to significant wealth over long periods due to compound interest.
        </p>
      </div>
    </aside>
  );
}
