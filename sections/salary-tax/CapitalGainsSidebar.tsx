"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { CapitalGainsInputs } from '@/hooks/useCapitalGainsCalculator';

interface CapitalGainsSidebarProps {
  inputs: CapitalGainsInputs;
  onUpdate: (newInputs: Partial<CapitalGainsInputs>) => void;
}

export function CapitalGainsSidebar({ inputs, onUpdate }: CapitalGainsSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Asset Transaction
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="purchasePrice"
            label="Purchase Price ($)"
            value={inputs.purchasePrice}
            onChange={(val) => onUpdate({ purchasePrice: Number(val) })}
            min={0}
            step={100}
          />
          <CalculatorInput
            id="salePrice"
            label="Sale Price ($)"
            value={inputs.salePrice}
            onChange={(val) => onUpdate({ salePrice: Number(val) })}
            min={0}
            step={100}
          />
          <div className="flex flex-col">
            <label htmlFor="holdingPeriod" className="text-sm font-medium text-slate-700 mb-1">
              Holding Period
            </label>
            <select
              id="holdingPeriod"
              value={inputs.holdingPeriod}
              onChange={(e) => onUpdate({ holdingPeriod: e.target.value })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
            >
              <option value="long">More than 1 year (Long-term)</option>
              <option value="short">1 year or less (Short-term)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Tax Profile
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="taxableIncome"
            label="Annual Taxable Income ($)"
            value={inputs.taxableIncome}
            onChange={(val) => onUpdate({ taxableIncome: Number(val) })}
            min={0}
            step={1000}
          />
          <div className="flex flex-col">
            <label htmlFor="filingStatus" className="text-sm font-medium text-slate-700 mb-1">
              Filing Status
            </label>
            <select
              id="filingStatus"
              value={inputs.filingStatus}
              onChange={(e) => onUpdate({ filingStatus: e.target.value })}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
            >
              <option value="single">Single</option>
              <option value="married">Married Filing Jointly</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
