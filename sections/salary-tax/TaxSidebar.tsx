"use client";

import React, { useId } from 'react';
import { Landmark } from 'lucide-react';
import CalculatorInput from '@/components/common/CalculatorInput';

import type { TaxYear } from '@/lib/tax-utils';

interface TaxSidebarProps {
  taxYear: TaxYear;
  onTaxYearChange: (val: TaxYear) => void;
  grossSalary: number;
  filingStatus: 'single' | 'married';
  state: string;
  preTaxDeductions: number;
  onGrossSalaryChange: (val: number) => void;
  onFilingStatusChange: (val: 'single' | 'married') => void;
  onStateChange: (val: string) => void;
  onPreTaxDeductionsChange: (val: number) => void;
}

export default function TaxSidebar({
  taxYear,
  onTaxYearChange,
  grossSalary,
  filingStatus,
  state,
  preTaxDeductions,
  onGrossSalaryChange,
  onFilingStatusChange,
  onStateChange,
  onPreTaxDeductionsChange,
}: TaxSidebarProps) {
  const yearId = useId();
  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida',
    'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine',
    'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska',
    'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
    'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas',
    'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">

      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Salary Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your income and filing status</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <label htmlFor={yearId} className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Tax Year</label>
          <select id={yearId} value={taxYear} onChange={(event) => onTaxYearChange(Number(event.target.value) as TaxYear)} className="w-full h-11 px-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold text-slate-800">
            {[2025, 2026, 2027].map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
        <CalculatorInput
          label="Gross Annual Salary"
          value={grossSalary}
          onChange={onGrossSalaryChange}
          suffix="USD"
          min={0}
        />

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Filing Status</label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onFilingStatusChange('single')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                filingStatus === 'single'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Single
            </button>
            <button
              onClick={() => onFilingStatusChange('married')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                filingStatus === 'married'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Married Filing Jointly
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">State</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Landmark className="w-4 h-4" />
            </span>
            <select
              value={state}
              onChange={(e) => onStateChange(e.target.value)}
              title="Select State"
              className="w-full pl-11 pr-4 h-11 bg-slate-50 border-2 border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 hover:border-slate-200 outline-none font-bold text-slate-800 transition-all appearance-none"
            >
              {states.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <CalculatorInput
          label="Income-Tax-Only Pre-Tax Deductions"
          value={preTaxDeductions}
          onChange={onPreTaxDeductionsChange}
          suffix="USD"
          min={0}
          max={grossSalary}
          helpText="Annual deductions such as traditional 401(k); capped at salary in this estimate."
        />
      </div>

      <div className="mt-auto p-4 bg-slate-50 rounded-lg border border-slate-200">
        <p className="text-xs text-slate-500 leading-relaxed italic">
          Federal rates and Social Security cap for {taxYear}. State tax is an illustrative 5% of federal taxable income outside no-wage-tax states, not the actual state rate. One wage earner; no local tax, credits, itemized deductions or actual payroll withholding.
        </p>
      </div>
    </aside>
  );
}
