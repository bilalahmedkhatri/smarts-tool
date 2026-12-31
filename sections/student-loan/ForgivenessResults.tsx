"use client";

import { ForgivenessResults } from '../../lib/student-loan-utils';
import ResultCard from '../../components/common/ResultCard';

export function ForgivenessResultsView({ results }: { results: ForgivenessResults | null }) {
  const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5 text-sm text-blue-900">
        <strong>Illustrative estimate only.</strong> Assumes one loan, no existing unpaid interest, constant monthly payments, interest accrued monthly on principal, no interest subsidy, capitalization or fees. Actual payments, interest and eligibility may change; potential taxes on discharge are not included. Confirm your eligibility and payment count with Federal Student Aid or your servicer.
      </div>
      {!results ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 text-slate-600">
          Enter a positive principal balance and valid repayment details, then confirm the terms to see a projection.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResultCard label="Assumed monthly payment" value={money(results.monthlyPayment)} />
            <ResultCard label="Projected payments from today" value={money(results.totalPaid)} />
            <ResultCard label="Potential remaining balance at discharge" value={money(results.amountForgiven)} highlight />
            <ResultCard label={results.amountForgiven > 0 ? "Remaining qualifying payment months" : "Projected payoff months"} value={String(results.amountForgiven > 0 ? results.monthsToForgiveness : results.monthsProjected)} />
          </div>
          <p className="text-sm text-slate-600">{results.amountForgiven > 0 ? 'This is the projected balance if all remaining payments qualify; it is not an approved forgiveness amount.' : 'Under these assumptions, the projected balance is fully repaid by the end of the qualifying period.'}</p>
        </>
      )}
    </div>
  );
}
