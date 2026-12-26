"use client";

import { useId } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { retirementPlanWarnings, type RetirementYear } from '@/lib/tax/retirement-limits';
import { Four01kInputs } from '@/hooks/useFour01kCalculator';
import { User, Calendar, PiggyBank, DollarSign, Percent, Building2, TrendingUp, ArrowUp } from 'lucide-react';

interface Four01kSidebarProps {
  inputs: Four01kInputs;
  onUpdate: (newInputs: Partial<Four01kInputs>) => void;
}

export function Four01kSidebar({ inputs, onUpdate }: Four01kSidebarProps) {
  const yearId = useId();
  const warning = retirementPlanWarnings(inputs.taxYear, inputs.currentAge, inputs.annualSalary, inputs.contributionPercent, inputs.employerMatchPercent, inputs.employerMatchLimit);
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">401(k) Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your current age, salary, and contribution plan</p>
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
          label="Annual Salary"
          value={inputs.annualSalary}
          onChange={(v) => onUpdate({ annualSalary: v })}
          suffix="USD"
          min={0}
        />

        <CalculatorInput
          label="Your Contribution"
          value={inputs.contributionPercent}
          onChange={(v) => onUpdate({ contributionPercent: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          min={0}
          max={100}
        />

        <div className="pt-4 border-t border-slate-100 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Employer Match"
              value={inputs.employerMatchPercent}
              onChange={(v) => onUpdate({ employerMatchPercent: v })}
              icon={<Building2 className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={200}
            />
            <CalculatorInput
              label="Match Limit"
              value={inputs.employerMatchLimit}
              onChange={(v) => onUpdate({ employerMatchLimit: v })}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={100}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CalculatorInput
              label="Annual Return"
              value={inputs.annualReturn}
              onChange={(v) => onUpdate({ annualReturn: v })}
              icon={<TrendingUp className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
            <CalculatorInput
              label="Salary Increase"
              value={inputs.annualSalaryIncrease}
              onChange={(v) => onUpdate({ annualSalaryIncrease: v })}
              icon={<ArrowUp className="w-4 h-4" />}
              suffix="%"
              step="0.1"
              min={0}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>{inputs.taxYear} general employee deferral limit:</strong> ${warning.maxEmployee.toLocaleString('en-US')} USD (assuming eligible catch-up). Employer matching is separate, subject to plan rules, compensation and combined annual additions limits.
          {warning.exceedsEmployee && <span role="status" className="block mt-2 text-rose-700 font-bold">Entered first-year employee contribution exceeds the general limit or salary.</span>}
          {warning.exceedsPlan && <span role="status" className="block mt-2 text-rose-700 font-bold">Entered first-year combined contributions exceed the general plan or compensation limit.</span>}
          {warning.exceedsCompensation && <span role="status" className="block mt-2 text-rose-700 font-bold">Salary exceeds the plan compensation limit; actual matching may be lower.</span>}
          <span className="block mt-2">Growth is hypothetical; future annual limits are not applied to projections. <a className="underline" href="https://www.irs.gov/irb/2026-48_irb">IRS plan limits</a></span>
        </p>
      </div>
    </aside>
  );
}
