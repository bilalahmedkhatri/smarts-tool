"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { DividendInputs } from '@/hooks/useDividendCalculator';

interface DividendSidebarProps {
  inputs: DividendInputs;
  onUpdate: (newInputs: Partial<DividendInputs>) => void;
}

export function DividendSidebar({ inputs, onUpdate }: DividendSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Initial Investment
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="initialInvestment"
            label="Starting Principal ($)"
            value={inputs.initialInvestment}
            onChange={(val) => onUpdate({ initialInvestment: Number(val) })}
            min={0}
            step={1000}
          />
          <CalculatorInput
            id="annualContribution"
            label="Annual Contribution ($)"
            value={inputs.annualContribution}
            onChange={(val) => onUpdate({ annualContribution: Number(val) })}
            min={0}
            step={100}
          />
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Growth & Yield
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="dividendYield"
            label="Dividend Yield (%)"
            value={inputs.dividendYield}
            onChange={(val) => onUpdate({ dividendYield: Number(val) })}
            min={0}
            step={0.1}
          />
          <CalculatorInput
            id="stockGrowthRate"
            label="Stock Growth Rate (%)"
            value={inputs.stockGrowthRate}
            onChange={(val) => onUpdate({ stockGrowthRate: Number(val) })}
            min={0}
            step={0.5}
          />
          <CalculatorInput
            id="yearsToGrow"
            label="Years to Grow"
            value={inputs.yearsToGrow}
            onChange={(val) => onUpdate({ yearsToGrow: Number(val) })}
            min={1}
            max={100}
            step={1}
          />
          <div className="flex items-center space-x-3 pt-4">
            <input
              type="checkbox"
              id="reinvestDividends"
              checked={inputs.reinvestDividends}
              onChange={(e) => onUpdate({ reinvestDividends: e.target.checked })}
              className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="reinvestDividends" className="text-sm font-bold text-slate-700 cursor-pointer uppercase tracking-tight">
              Reinvest Dividends (DRIP)
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
