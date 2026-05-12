"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { DividendInputs } from '@/hooks/useDividendCalculator';
import { Wallet, PlusCircle, Percent, TrendingUp, Calendar, Repeat } from 'lucide-react';

interface DividendSidebarProps {
  inputs: DividendInputs;
  onUpdate: (newInputs: Partial<DividendInputs>) => void;
}

export function DividendSidebar({ inputs, onUpdate }: DividendSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Dividend Details</h2>
        <p className="text-xs text-slate-500 font-medium">Set your starting investment, yield, and growth expectations</p>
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
          label="Annual Contribution"
          value={inputs.annualContribution}
          onChange={(v) => onUpdate({ annualContribution: v })}
          icon={<PlusCircle className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Dividend Yield"
            value={inputs.dividendYield}
            onChange={(v) => onUpdate({ dividendYield: v })}
            icon={<Percent className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
          />
          <CalculatorInput
            label="Stock Growth"
            value={inputs.stockGrowthRate}
            onChange={(v) => onUpdate({ stockGrowthRate: v })}
            icon={<TrendingUp className="w-4 h-4" />}
            suffix="%"
            step="0.1"
            min={0}
          />
        </div>

        <CalculatorInput
          label="Years to Grow"
          value={inputs.yearsToGrow}
          onChange={(v) => onUpdate({ yearsToGrow: v })}
          icon={<Calendar className="w-4 h-4" />}
          min={0}
          max={100}
        />

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => onUpdate({ reinvestDividends: !inputs.reinvestDividends })}
            className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${
              inputs.reinvestDividends ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`block w-4 h-4 bg-white rounded-full shadow-sm transition-transform absolute top-1 ${
                inputs.reinvestDividends ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <label className="text-xs font-bold text-slate-700 cursor-pointer uppercase tracking-wider flex items-center gap-1.5">
            <Repeat className="w-3.5 h-3.5" />
            Reinvest Dividends (DRIP)
          </label>
        </div>
      </div>

      <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
        <p className="text-xs text-emerald-700 leading-relaxed font-medium">
          <strong>DRIP Power:</strong> Reinvesting dividends lets you buy more shares, which produce more dividends — creating a powerful snowball effect over time.
        </p>
      </div>
    </aside>
  );
}
