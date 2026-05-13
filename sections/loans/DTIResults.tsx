"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { DTIResults } from '@/hooks/useDebtToIncomeCalculator';
import { useSettings } from '@/context/SettingsContext';
import { Percent, Wallet, PiggyBank, Target } from 'lucide-react';

interface DTIResultsViewProps {
  results: DTIResults;
}

export function DTIResultsView({ results }: DTIResultsViewProps) {
  const { formatMoney } = useSettings();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Ratio Analysis"
        description="Lenders use your DTI ratio to assess your ability to manage monthly payments."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Current DTI Ratio"
          value={`${results.currentDTI.toFixed(1)}%`}
          subtitle={results.currentStatus.text}
          icon={<Percent className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Borrowing Power"
          value={formatMoney(results.remainingBorrowingPower)}
          subtitle="Available for new debt (to 43%)"
          icon={<Wallet className="w-5 h-5 text-emerald-600" />}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Monthly Debt Breakdown</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Monthly Debt</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.totalCurrentDebt)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">43% DTI Limit</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.maxDebt43)}</p>
            </div>
            {results.totalFutureDebt > results.totalCurrentDebt && (
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Future DTI</p>
                <p className="text-2xl font-black text-blue-300">{results.futureDTI.toFixed(1)}%</p>
              </div>
            )}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2">Mortgage Qualification Tip</p>
          <p className="text-slate-300 text-sm mt-1 leading-relaxed">
            Most mortgage lenders look for a DTI of 36% to 43%. If your ratio is above 43%, paying down credit cards or car loans can help you qualify for a home.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
