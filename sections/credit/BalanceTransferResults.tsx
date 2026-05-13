"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { BalanceTransferResults } from '@/hooks/useBalanceTransferCalculator';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface BalanceTransferResultsViewProps {
  results: BalanceTransferResults;
}

export function BalanceTransferResultsView({ results }: BalanceTransferResultsViewProps) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <ResultCard
          title="Potential Savings"
          value={results.savings >= 99999 ? 'DEBT FREE' : `$${Math.max(0, results.savings).toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description={results.savings > 0 ? "Total saved by transferring" : "Transfer may cost more"}
          highlight
        />
        <ResultCard
          title="Transfer Fee"
          value={`$${results.transferFeeAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          description="Upfront cost to move balance"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
          <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
            <div className="w-1.5 h-4 bg-red-500 rounded-full" />
            Current Trajectory
          </h3>
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time to Payoff</p>
                <p className="text-2xl font-black text-slate-900">{results.currentMonths === -1 ? 'Never' : `${results.currentMonths} months`}</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Interest</p>
              <p className="text-2xl font-black text-red-600">${results.currentInterestPaid.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50">
          <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
            <div className="w-1.5 h-4 bg-blue-500 rounded-full" />
            Transfer Scenario
          </h3>
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time to Payoff</p>
                <p className="text-2xl font-black text-slate-900">{results.newMonths === -1 ? 'Never' : `${results.newMonths} months`}</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Interest + Fee</p>
              <p className="text-2xl font-black text-blue-600">${(results.newInterestPaid + results.transferFeeAmount).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
          </div>
        </div>
      </div>

      {results.savings > 0 && (
        <div className="mt-8 bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <h3 className="font-black text-emerald-900 mb-2 uppercase tracking-tight text-sm">Strategic Insight</h3>
          <p className="text-sm text-emerald-800 leading-relaxed font-medium">
            Moving this balance saves you <strong>${results.savings.toLocaleString()}</strong>. Ensure you don't use the original card again while paying off the transfer to maximize your path to zero debt.
          </p>
        </div>
      )}
      <AffiliateRecommendation category="balance-transfer" />
    </div>
  );
}
