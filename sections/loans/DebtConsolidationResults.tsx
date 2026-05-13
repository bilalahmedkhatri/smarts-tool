"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { DebtConsolidationResults } from '@/hooks/useDebtConsolidation';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, TrendingDown, BadgePercent, PiggyBank } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface DebtConsolidationResultsViewProps {
  results: DebtConsolidationResults;
}

export function DebtConsolidationResultsView({ results }: DebtConsolidationResultsViewProps) {
  const { formatMoney } = useSettings();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Consolidation Analysis"
        description="See how much you save by consolidating your debt into a single loan."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="New Monthly Payment"
          value={formatMoney(results.newMonthlyPayment)}
          subtitle="Your single consolidated payment"
          icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Monthly Savings"
          value={formatMoney(results.monthlySavings)}
          subtitle="Extra cash flow per month"
          icon={<TrendingDown className="w-5 h-5 text-emerald-600" />}
          trend={{
            value: results.monthlySavings > 0 ? 'Savings' : 'Extra Cost',
            isPositive: results.monthlySavings > 0,
          }}
        />
        <ResultCard
          label="Old Total Interest"
          value={formatMoney(results.oldTotalInterest)}
          subtitle="Interest at current APR"
          icon={<BadgePercent className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="New Total Interest"
          value={formatMoney(results.newTotalInterest)}
          subtitle="Interest with consolidation"
          icon={<BadgePercent className="w-5 h-5 text-blue-600" />}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-2">Interest & Total Cost</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Old Total Interest</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.oldTotalInterest)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">New Total Interest</p>
              <p className="text-2xl font-black text-blue-300">{formatMoney(results.newTotalInterest)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Interest Saved</p>
              <p className="text-2xl font-black text-emerald-400">
                {results.totalInterestSaved > 0 ? formatMoney(results.totalInterestSaved) : '$0'}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>

      {results.totalInterestSaved > 0 && (
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
          <div className="relative z-10">
            <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-2">Smart Move!</p>
            <h3 className="text-xl font-bold">
              You could save{' '}
              <span className="text-emerald-400">{formatMoney(results.totalInterestSaved)}</span>
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              Consolidating your debt at a lower rate reduces total interest and gives you a clear repayment timeline.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
        </div>
      )}

      <AffiliateRecommendation category="debt-consolidation" />
    </div>
  );
}
