import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';

interface TaxSidebarProps {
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
  grossSalary,
  filingStatus,
  state,
  preTaxDeductions,
  onGrossSalaryChange,
  onFilingStatusChange,
  onStateChange,
  onPreTaxDeductionsChange,
}: TaxSidebarProps) {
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
        <CalculatorInput
          label="Gross Annual Salary"
          value={grossSalary}
          onChange={onGrossSalaryChange}
          icon="$"
        />

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Filing Status</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onFilingStatusChange('single')}
              className={`py-2 px-3 text-xs font-bold rounded border transition-all ${
                filingStatus === 'single' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              Single
            </button>
            <button
              onClick={() => onFilingStatusChange('married')}
              className={`py-2 px-3 text-xs font-bold rounded border transition-all ${
                filingStatus === 'married' ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
              }`}
            >
              Married
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">State</label>
          <select
            value={state}
            onChange={(e) => onStateChange(e.target.value)}
            title="Select State"
            className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-900 text-sm"
          >
            {states.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <CalculatorInput
          label="Pre-Tax Deductions (401k, etc.)"
          value={preTaxDeductions}
          onChange={onPreTaxDeductionsChange}
          icon="$"
          helpText="Annual total deductions"
        />
      </div>

      <div className="mt-auto p-4 bg-slate-50 rounded-lg border border-slate-200">
        <p className="text-xs text-slate-500 leading-relaxed italic">
          *Tax estimates based on 2025 federal tax brackets. State tax is estimated.
        </p>
      </div>
    </aside>
  );
}
