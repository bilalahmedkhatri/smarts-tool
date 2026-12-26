"use client";

import { useId } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { iraLimit, rothEligibility, type RothFilingStatus, type RetirementYear } from '@/lib/tax/retirement-limits';
import { RothIraInputs } from '@/hooks/useRothIraCalculator';
import { User, Calendar, PiggyBank, DollarSign, TrendingUp } from 'lucide-react';

export type RothEligibilityInputs = {
  check: boolean;
  status: RothFilingStatus;
  compensation: string;
  magi: string;
  traditional: string;
};
interface RothIraSidebarProps {
  inputs: RothIraInputs;
  eligibilityInputs: RothEligibilityInputs;
  onEligibilityUpdate: (update: Partial<RothEligibilityInputs>) => void;
  onUpdate: (newInputs: Partial<RothIraInputs>) => void;
}

export function RothIraSidebar({ inputs, onUpdate, eligibilityInputs, onEligibilityUpdate }: RothIraSidebarProps) {
  const yearId = useId();
  const { check, status, compensation, magi, traditional } = eligibilityInputs;
  const valid = [compensation, magi, traditional].every(v => v.trim() !== '' && Number.isFinite(Number(v))) && Number(compensation) >= 0 && Number(traditional) >= 0;
  const eligibility = valid ? rothEligibility(inputs.taxYear, inputs.currentAge, status, Number(compensation), Number(magi), Number(traditional)) : null;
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

      <div className="p-4 border border-slate-200 rounded-xl space-y-3">
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={check} onChange={e => onEligibilityUpdate({ check: e.target.checked })} /> Check direct Roth IRA eligibility (optional)</label>
        {check && <div className="space-y-3 text-sm">
          <label className="block">Filing status<select aria-label="Roth filing status" value={status} onChange={e => onEligibilityUpdate({ status: e.target.value as RothFilingStatus })} className="block w-full border rounded p-2">
            <option value="single-or-hoh">Single / head of household</option>
            <option value="joint-or-surviving">Married filing jointly / qualifying surviving spouse</option>
            <option value="separate-lived-apart">Married filing separately, lived apart all year</option>
            <option value="separate-lived-together">Married filing separately, lived with spouse during year</option>
          </select></label>
          <label className="block">Taxable compensation available for your IRA (USD)<input aria-label="Taxable compensation" type="number" min={0} value={compensation} onChange={e => onEligibilityUpdate({ compensation: e.target.value })} className="block w-full border rounded p-2" /></label>
          <label className="block">Modified adjusted gross income for Roth IRA purposes (USD)<input aria-label="Roth MAGI" type="number" value={magi} onChange={e => onEligibilityUpdate({ magi: e.target.value })} className="block w-full border rounded p-2" /></label>
          <label className="block">Traditional and other non-Roth regular IRA contributions this year (USD)<input aria-label="Other IRA contributions" type="number" min={0} value={traditional} onChange={e => onEligibilityUpdate({ traditional: e.target.value })} className="block w-full border rounded p-2" /></label>
          <p className="text-xs text-slate-600">Enter total regular non-Roth IRA contributions, or 0. Joint filers may include eligible spousal compensation available to this IRA after accounting for the spouse's contributions. See <a className="underline" href="https://www.irs.gov/publications/p590a">IRS Publication 590-A</a> to compute Roth MAGI and special spousal rules. Excludes rollovers, conversions and employer SEP/SIMPLE contributions.</p>
          {eligibility ? <div role="status" className="p-3 bg-indigo-50 rounded">
            <p>General combined limit: <strong>${eligibility.general.toLocaleString('en-US')} USD</strong></p>
            <p>Estimated eligible direct Roth contribution: <strong>${eligibility.eligible.toLocaleString('en-US')} USD</strong></p>
            <p>MAGI phase-out range: ${eligibility.lower.toLocaleString('en-US')}–${eligibility.upper.toLocaleString('en-US')}</p>
            {inputs.annualContribution > eligibility.eligible && <p className="font-bold text-rose-700">Your planned contribution exceeds the estimated eligible direct Roth contribution.</p>}
            {Number(traditional) > eligibility.compensationLimit && <p className="font-bold text-rose-700">Other IRA contributions exceed the compensation-limited combined allowance.</p>}
          </div> : <p>Enter all three amounts to calculate your estimated eligible contribution.</p>}
          <p className="text-xs">This check does not change your hypothetical growth projection or establish tax filing eligibility. Qualified distributions generally require a five-tax-year period and an eligible condition (such as age 59½); other withdrawals can be taxable or penalized.</p>
        </div>}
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
