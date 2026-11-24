"use client";

import { StudentLoanResults } from '../../lib/student-loan-utils';
import ResultCard from '../../components/common/ResultCard';
import { TrendingDown, Calendar, DollarSign, Clock } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';
import { useSettings } from '@/context/SettingsContext';

interface StudentLoanResultsViewProps {
  results: StudentLoanResults;
}

export function StudentLoanResultsView({ results }: StudentLoanResultsViewProps) {
  const { formatMoney } = useSettings();
  const formatCurrency = formatMoney;

  const formatMonths = (months: number) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years === 0) return `${months} months`;
    if (remainingMonths === 0) return `${years} years`;
    return `${years} yrs ${remainingMonths} mos`;
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="Monthly Payment"
          value={formatCurrency(results.monthlyPayment)}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
          description="Your estimated minimum monthly payment"
          color="blue"
        />
        <ResultCard
          label="Total Interest"
          value={formatCurrency(results.totalInterest)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          description="Total interest paid over the life of the loan"
          color="amber"
        />
        <ResultCard
          label="Total Cost"
          value={formatCurrency(results.totalCost)}
          icon={<DollarSign className="w-5 h-5 text-emerald-600" />}
          description="Principal plus total interest"
          color="emerald"
        />
        <ResultCard
          label="Payoff Timeline"
          value={formatMonths(results.monthsToPayOff)}
          icon={<Calendar className="w-5 h-5 text-indigo-600" />}
          description="Standard time to pay off your loan"
          color="indigo"
        />
      </div>

      {results.interestSavings > 0 && (
        <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingDown className="w-32 h-32 text-emerald-600 rotate-12" />
          </div>
          <div className="relative z-10">
            <h3 className="text-emerald-900 font-black text-xl mb-4 flex items-center gap-2">
              <TrendingDown className="w-6 h-6" />
              Impact of Extra Payments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Interest Savings</p>
                <p className="text-3xl font-black text-emerald-900">{formatCurrency(results.interestSavings)}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Time Saved</p>
                <p className="text-3xl font-black text-emerald-900">{formatMonths(results.timeSavingsMonths)}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">New Payoff Time</p>
                <p className="text-3xl font-black text-emerald-900">{formatMonths(results.monthsToPayOffWithExtra)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      <AffiliateRecommendation category="student-loan" />
    </div>
  );
}
