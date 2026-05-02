"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { PaycheckInputs } from '@/hooks/usePaycheckCalculator';

interface PaycheckSidebarProps {
  inputs: PaycheckInputs;
  onUpdate: (newInputs: Partial<PaycheckInputs>) => void;
}

export function PaycheckSidebar({ inputs, onUpdate }: PaycheckSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-blue-600 rounded-full" />
          Earnings
        </h3>
        <CalculatorInput
          id="annualSalary"
          label="Gross Annual Salary ($)"
          value={inputs.annualSalary}
          onChange={(val) => onUpdate({ annualSalary: Number(val) })}
          min={0}
          step={1000}
        />
        <div className="flex flex-col">
          <label htmlFor="payFrequency" className="text-sm font-medium text-slate-700 mb-1">
            Pay Frequency
          </label>
          <select
            id="payFrequency"
            value={inputs.payFrequency}
            onChange={(e) => onUpdate({ payFrequency: Number(e.target.value) })}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
          >
            <option value={52}>Weekly (52/yr)</option>
            <option value={26}>Bi-weekly (26/yr)</option>
            <option value={24}>Semi-monthly (24/yr)</option>
            <option value={12}>Monthly (12/yr)</option>
          </select>
        </div>
      </div>

      <div className="space-y-6 pt-6 border-t border-slate-100">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-emerald-600 rounded-full" />
          Tax Profile
        </h3>
        <div className="flex flex-col">
          <label htmlFor="filingStatus" className="text-sm font-medium text-slate-700 mb-1">
            Filing Status
          </label>
          <select
            id="filingStatus"
            value={inputs.filingStatus}
            onChange={(e) => onUpdate({ filingStatus: e.target.value })}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-slate-800"
          >
            <option value="single">Single</option>
            <option value="married">Married Filing Jointly</option>
          </select>
        </div>
      </div>
    </div>
  );
}
