"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { DebtConsolidationResults } from '@/hooks/useDebtConsolidation';

interface DebtConsolidationResultsViewProps {
  results: DebtConsolidationResults;
}

export function DebtConsolidationResultsView({ results }: DebtConsolidationResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          title="New Monthly Payment"
          value={`$${results.newMonthlyPayment.toFixed(2)}`}
          description="Your single consolidated payment"
          highlight
        />
        <ResultCard
          title="Monthly Savings"
          value={`$${results.monthlySavings.toFixed(2)}`}
          description="Extra cash flow per month"
          trend={{
            value: results.monthlySavings > 0 ? 'Savings' : 'Extra Cost',
            isPositive: results.monthlySavings > 0
          }}
        />
      </div>

      <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
        <h3 className="text-xl font-black text-slate-900 mb-6 border-b pb-4">Interest & Total Cost</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Old Total Interest</p>
            <p className="text-2xl font-black text-slate-900">
              ${results.oldTotalInterest.toFixed(0)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">New Total Interest</p>
            <p className="text-2xl font-black text-blue-600">
              ${results.newTotalInterest.toFixed(0)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Interest Saved</p>
            <p className="text-2xl font-black text-emerald-600">
              ${results.totalInterestSaved.toFixed(0)}
            </p>
          </div>
        </div>
      </div>

      {results.totalInterestSaved > 0 && (
        <div className="mt-8 bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <h3 className="font-black text-emerald-900 mb-2 uppercase tracking-tight">Smart Move!</h3>
          <p className="text-sm text-emerald-800 leading-relaxed font-medium">
            Consolidating could save you <strong>${results.totalInterestSaved.toFixed(0)}</strong> in interest charges. This effectively lowers the cost of your debt while giving you a clear end date.
          </p>
        </div>
      )}
    </div>
  );
}
