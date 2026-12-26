"use client";

import { useId } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { iraLimit, type RetirementYear } from '@/lib/tax/retirement-limits';
import { RothIraInputs } from '@/hooks/useRothIraCalculator';
import { User, Calendar, PiggyBank, DollarSign, TrendingUp } from 'lucide-react';

interface RothIraSidebarProps {
  inputs: RothIraInputs;
  onUpdate: (newInputs: Partial<RothIraInputs>) => void;
}

export function RothIraSidebar({ inputs, onUpdate }: RothIraSidebarProps) {
  const yearId = useId();
  const limit = iraLimit(inputs.taxYear, inputs.currentAge);
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Investor Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your age, savings, and contribution plan</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <label htmlFor={yearId} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contribution Reference Year</label>
          <select id={yearId} value={inputs.taxYear} onChange={event => onUpdate({ taxYear: Number(event.target.value) as RetirementYear })} className="w-full h-11 px-4 bg-slate-50 border-2 border-slate-100 rounded-xl font-bold">
            <option value={2026}>2026</option><option value={2027}>2027</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Age at End of Reference Year"
            value={inputs.currentAge}
            onChange={(v) => onUpdate({ currentAge: v })}
            icon={<User className="w-4 h-4" />}
            min={18}
            max={100}
          />
          <CalculatorInput
            label="Retire at Age"
            value={inputs.retirementAge}
            onChange={(v) => onUpdate({ retirementAge: v })}
            icon={<Calendar className="w-4 h-4" />}
            min={inputs.currentAge}
            max={100}
          />
        </div>

        <CalculatorInput
          label="Current Balance"
          value={inputs.currentBalance}
          onChange={(v) => onUpdate({ currentBalance: v })}
          icon={<PiggyBank className="w-4 h-4" />}
          suffix="USD"
          min={0}
        />

        <CalculatorInput
          label="Annual Contribution"
          value={inputs.annualContribution}
          onChange={(v) => onUpdate({ annualContribution: v })}
          suffix="USD"
          min={0}
        />

        <CalculatorInput
          label="Expected Return"
          value={inputs.annualReturn}
          onChange={(v) => onUpdate({ annualReturn: v })}
          icon={<TrendingUp className="w-4 h-4" />}
          suffix="%"
          step="0.1"
          min={0}
        />
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed font-medium">
          <strong>{inputs.taxYear} general combined IRA limit:</strong> ${limit.toLocaleString('en-US')} USD. Actual eligibility depends on taxable compensation, modified adjusted gross income, filing status and contributions to other IRAs. Qualified Roth withdrawals may be tax-free.
          {inputs.annualContribution > limit && <span role="status" className="block mt-2 text-rose-700 font-bold">Your annual contribution exceeds the general limit. The projection will remain hypothetical; it does not establish eligibility or change your input.</span>}
          <span className="block mt-2">Future limits may change. <a className="underline" href="https://www.irs.gov/irb/2026-48_irb">IRS limits and eligibility</a></span>
        </p>
      </div>
    </aside>
  );
}
