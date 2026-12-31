"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { CapitalGainsInputs } from '@/hooks/useCapitalGainsCalculator';
import { DollarSign, TrendingUp, Percent, FileText } from 'lucide-react';

interface CapitalGainsSidebarProps {
  inputs: CapitalGainsInputs;
  onUpdate: (newInputs: Partial<CapitalGainsInputs>) => void;
}

export function CapitalGainsSidebar({ inputs, onUpdate }: CapitalGainsSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Asset Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your purchase and sale information</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Purchase Price"
          value={inputs.purchasePrice}
          onChange={(v) => onUpdate({ purchasePrice: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Sale Price"
          value={inputs.salePrice}
          onChange={(v) => onUpdate({ salePrice: v })}
          icon={<TrendingUp className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Holding Period
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onUpdate({ holdingPeriod: 'long' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                inputs.holdingPeriod === 'long'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Long-term
            </button>
            <button
              onClick={() => onUpdate({ holdingPeriod: 'short' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                inputs.holdingPeriod === 'short'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Short-term
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">Tax Profile</h2>
            <p className="text-xs text-slate-500 font-medium">Your income and filing status</p>
          </div>

          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
            Tax year
            <select value={inputs.taxYear} onChange={e => onUpdate({ taxYear: Number(e.target.value) as 2026 | 2027 })} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-900">
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
          </label>

          <CalculatorInput
            label="Ordinary taxable income (excluding this gain)"
            helpText="After applicable deductions; exclude this sale and other preferential-rate gains."
            value={inputs.taxableIncome}
            onChange={(v) => onUpdate({ taxableIncome: v })}
            icon={<Percent className="w-4 h-4" />}
            suffix="$"
            min={0}
          />

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Filing Status
            </label>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => onUpdate({ filingStatus: 'single' })}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  inputs.filingStatus === 'single'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Single
              </button>
              <button
                onClick={() => onUpdate({ filingStatus: 'married' })}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  inputs.filingStatus === 'married'
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Married Jointly
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-amber-50 border border-amber-100 rounded-xl">
        <p className="text-xs text-amber-700 leading-relaxed font-medium">
          <strong>Tax Tip:</strong> Ordinary investment assets held for more than one year may qualify for lower long-term capital gains rates (0%, 15%, or 20%) instead of ordinary income rates.
        </p>
      </div>
    </aside>
  );
}
