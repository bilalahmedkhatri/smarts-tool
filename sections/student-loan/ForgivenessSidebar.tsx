"use client";

import { ForgivenessInputs } from '../../lib/student-loan-utils';
import CalculatorInput from '../../components/common/CalculatorInput';
import { DollarSign, Percent, Users, MapPin, Briefcase } from 'lucide-react';

interface ForgivenessSidebarProps {
  inputs: ForgivenessInputs;
  onUpdate: (updates: Partial<ForgivenessInputs>) => void;
}

export function ForgivenessSidebar({ inputs, onUpdate }: ForgivenessSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Forgiveness Details</h2>
        <p className="text-xs text-slate-500 font-medium">Estimate your eligibility and amount</p>
      </div>

      <div className="flex flex-col gap-5">
        <CalculatorInput
          label="Current Loan Balance"
          value={inputs.loanBalance}
          onChange={(v) => onUpdate({ loanBalance: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Interest Rate"
          value={inputs.interestRate}
          onChange={(v) => onUpdate({ interestRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />

        <CalculatorInput
          label="Annual Household Income"
          value={inputs.annualIncome}
          onChange={(v) => onUpdate({ annualIncome: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Family Size"
          value={inputs.familySize}
          onChange={(v) => onUpdate({ familySize: v })}
          icon={<Users className="w-4 h-4" />}
          min={1}
          max={20}
        />

        {/* State Toggle */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Residence State</label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['conus', 'alaska', 'hawaii'] as const).map((s) => (
              <button
                key={s}
                onClick={() => onUpdate({ state: s })}
                className={`flex-1 py-2 px-1 rounded-lg text-[10px] font-bold transition-all uppercase tracking-tighter ${
                  inputs.state === s
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {s === 'conus' ? 'Lower 48' : s.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Plan Toggle */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">Repayment Plan</label>
          <div className="flex flex-wrap gap-2">
            {(['SAVE', 'PSLF', 'IDR'] as const).map((p) => (
              <button
                key={p}
                onClick={() => onUpdate({ plan: p })}
                className={`flex-1 min-w-[60px] py-2 px-3 border-2 rounded-xl text-xs font-bold transition-all ${
                  inputs.plan === p
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-100 hover:border-slate-200 text-slate-500'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed">
          <strong>SAVE Plan:</strong> The new SAVE plan offers the most generous interest subsidies and lower monthly payments for many.
        </p>
      </div>
    </aside>
  );
}
