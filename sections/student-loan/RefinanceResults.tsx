"use client";

import { RefinanceResults } from '../../lib/student-loan-utils';
import ResultCard from '../../components/common/ResultCard';
import { TrendingDown, Calculator, DollarSign, ArrowDownCircle } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';
import { useSettings } from '@/context/SettingsContext';

interface RefinanceResultsViewProps {
  results: RefinanceResults;
}

export function RefinanceResultsView({ results }: RefinanceResultsViewProps) {
  const { formatMoney } = useSettings();
  const formatCurrency = formatMoney;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="New Monthly Payment"
          value={formatCurrency(results.newMonthlyPayment)}
          icon={<Calculator className="w-5 h-5 text-blue-600" />}
          description={`Compared to ${formatCurrency(results.currentMonthlyPayment)} current`}
          color="blue"
        />
        <ResultCard
          label="Monthly Savings"
          value={formatCurrency(results.monthlySavings)}
          icon={<ArrowDownCircle className={`w-5 h-5 ${results.monthlySavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} />}
          description={results.monthlySavings >= 0 ? "Lower monthly obligation" : "Higher monthly obligation"}
          color={results.monthlySavings >= 0 ? "emerald" : "rose"}
        />
        <ResultCard
          label="New Total Interest"
          value={formatCurrency(results.totalNewInterest)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          description={`Old total interest: ${formatCurrency(results.totalCurrentInterest)}`}
          color="amber"
        />
        <ResultCard
          label="Total Interest Savings"
          value={formatCurrency(results.totalInterestSavings)}
          icon={<DollarSign className={`w-5 h-5 ${results.totalInterestSavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} />}
          description="Savings over the full life of the loan"
          color={results.totalInterestSavings >= 0 ? "emerald" : "rose"}
        />
      </div>

      {results.totalInterestSavings > 0 && (
        <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingDown className="w-32 h-32 text-emerald-600 rotate-12" />
          </div>
          <div className="relative z-10">
            <h3 className="text-emerald-900 font-black text-xl mb-4 flex items-center gap-2">
              <TrendingDown className="w-6 h-6" />
              Significant Savings Found
            </h3>
            <p className="text-emerald-800 font-medium max-w-2xl">
              By refinancing to the new rate, you could save <strong>{formatCurrency(results.totalInterestSavings)}</strong> in total interest. That's money that stays in your pocket instead of going to the lender.
            </p>
          </div>
        </div>
      )}
      <AffiliateRecommendation category="student-loan" />
    </div>
  );
}
