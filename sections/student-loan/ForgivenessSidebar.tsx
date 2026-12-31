"use client";

import { FORGIVENESS_TERMS, ForgivenessInputs, ForgivenessPlan } from '../../lib/student-loan-utils';
import CalculatorInput from '../../components/common/CalculatorInput';

interface ForgivenessSidebarProps {
  inputs: ForgivenessInputs;
  onUpdate: (updates: Partial<ForgivenessInputs>) => void;
}

export function ForgivenessSidebar({ inputs, onUpdate }: ForgivenessSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Forgiveness scenario</h2>
        <p className="text-xs text-slate-500">Use the repayment amount and count confirmed by your loan servicer.</p>
      </div>
      <div className="space-y-5">
        <CalculatorInput id="forgiveness-principal" label="Current principal balance (USD)" value={inputs.loanBalance} onChange={loanBalance => onUpdate({ loanBalance })} min={0} step="0.01" />
        <CalculatorInput id="forgiveness-rate" label="Annual interest rate (%)" value={inputs.interestRate} onChange={interestRate => onUpdate({ interestRate })} min={0} max={100} step="0.01" />
        <label className="block text-sm font-bold text-slate-700">
          Confirmed program
          <select value={inputs.plan} onChange={e => onUpdate({ plan: e.target.value as ForgivenessPlan, qualifyingPayments: 0 })} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3">
            <option value="PSLF">PSLF (120 qualifying payments)</option>
            <option value="IBR20">Eligible IBR (20 years)</option>
            <option value="IBR25">Eligible IBR (25 years)</option>
          </select>
        </label>
        <CalculatorInput id="forgiveness-payment" label="Confirmed monthly payment (USD)" value={inputs.monthlyPayment} onChange={monthlyPayment => onUpdate({ monthlyPayment })} min={0} step="0.01" helpText="Use the official amount, including $0 only if confirmed." />
        <CalculatorInput id="forgiveness-count" label="Qualifying payments already credited" value={inputs.qualifyingPayments} onChange={qualifyingPayments => onUpdate({ qualifyingPayments })} min={0} max={FORGIVENESS_TERMS[inputs.plan]} step={1} />
        <label className="flex items-start gap-3 text-sm text-slate-700">
          <input type="checkbox" checked={inputs.confirmed} onChange={e => onUpdate({ confirmed: e.target.checked })} className="mt-1" />
          <span>I confirmed this program, payment amount and payment count with my servicer. I understand this is only a conditional projection, not an eligibility determination.</span>
        </label>
      </div>
      <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-xs text-indigo-800 space-y-2">
        <p>SAVE ended by court order in March 2026. RAP and plans with interest subsidies require separate calculations and are not modeled here.</p>
        <a className="underline font-bold" href="https://studentaid.gov/loan-simulator/">Official Federal Student Aid Loan Simulator</a>
        <p><a className="underline" href="https://studentaid.gov/articles/save/">SAVE transition guidance</a> · <a className="underline" href="https://studentaid.gov/manage-loans/repayment/plans">Current repayment plans</a></p>
      </div>
    </aside>
  );
}
