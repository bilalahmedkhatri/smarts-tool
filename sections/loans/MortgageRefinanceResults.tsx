"use client";

import { RefinanceResults } from '../../lib/refinance-utils';
import ResultCard from '../../components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, ArrowDownCircle, TrendingDown, Clock } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface RefinanceResultsViewProps {
  results: RefinanceResults;
}

export function RefinanceResultsView({ results }: RefinanceResultsViewProps) {
  const { formatMoney } = useSettings();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Refinance Analysis"
        description="See your monthly savings, break-even point, and total interest reduction."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="New Monthly Payment"
          value={formatMoney(results.newMonthlyPayment)}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
          subtitle="Your projected principal & interest"
          highlight
        />
        <ResultCard
          label="Monthly Savings"
          value={formatMoney(results.monthlySavings)}
          icon={<ArrowDownCircle className={`w-5 h-5 ${results.monthlySavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} />}
          subtitle={results.monthlySavings >= 0 ? 'Reduction in monthly cost' : 'Increase in monthly cost'}
        />
        <ResultCard
          label="Total Interest Savings"
          value={formatMoney(results.totalInterestSavings)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          subtitle="Over the life of the new loan"
        />
        <ResultCard
          label="Break-Even Point"
          value={results.breakEvenMonths === Infinity ? 'Never' : `${results.breakEvenMonths} Months`}
          icon={<Clock className="w-5 h-5 text-indigo-600" />}
          subtitle={results.breakEvenMonths !== Infinity ? `${(results.breakEvenMonths / 12).toFixed(1)} years` : 'Costs exceed savings'}
        />
      </div>

      {results.netSavings > 0 && (
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
          <div className="relative z-10">
            <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-2">Net Lifetime Savings</p>
            <h3 className="text-xl font-bold">
              Net savings:{' '}
              <span className="text-emerald-400">{formatMoney(results.netSavings)}</span>
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              After accounting for {formatMoney(results.totalInterestSavings - results.netSavings)} in refinancing costs.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
        </div>
      )}
      <AffiliateRecommendation category="refinance" />
    </div>
  );
}
