"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { PaycheckInputs } from '@/hooks/usePaycheckCalculator';
import { DollarSign } from 'lucide-react';

interface PaycheckSidebarProps {
  inputs: PaycheckInputs;
  onUpdate: (newInputs: Partial<PaycheckInputs>) => void;
}

const payFrequencies = [
  { value: 52, label: 'Weekly' },
  { value: 26, label: 'Bi-weekly' },
  { value: 24, label: 'Semi-monthly' },
  { value: 12, label: 'Monthly' },
];

export function PaycheckSidebar({ inputs, onUpdate }: PaycheckSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Earnings</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your salary and pay schedule</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Annual Salary"
          value={inputs.annualSalary}
          onChange={(v) => onUpdate({ annualSalary: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Pay Frequency
          </label>
          <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
            {payFrequencies.map((freq) => (
              <button
                key={freq.value}
                onClick={() => onUpdate({ payFrequency: freq.value })}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  inputs.payFrequency === freq.value
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {freq.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-1">Tax Profile</h2>
            <p className="text-xs text-slate-500 font-medium">Your filing status</p>
          </div>

          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Tax year
            <select aria-label="Tax year" value={inputs.taxYear}
              onChange={e => onUpdate({ taxYear: e.target.value === '2027' ? 2027 : 2026 })}
              className="block w-full mt-2 bg-slate-100 rounded-xl p-3 text-sm">
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
          </label>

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

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>Note:</strong> Annual federal planning estimate for one wage earner using the standard deduction. State and local taxes, credits, benefits and other payroll deductions are excluded. Actual withholding depends on Form W-4 and employer payroll calculations.
        </p>
      </div>
    </aside>
  );
}
