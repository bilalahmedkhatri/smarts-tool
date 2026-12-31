"use client";

import { CreditCardResults } from '../../lib/credit-card-utils';
import ResultCard from '../../components/common/ResultCard';
import { Calendar, TrendingDown, DollarSign, AlertCircle } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';
import { useSettings, formatMoney } from '@/context/SettingsContext';

interface CreditCardResultsViewProps {
  results: CreditCardResults;
}

export function CreditCardResultsView({ results }: CreditCardResultsViewProps) {
  const { settings } = useSettings();
  const formatCurrency = (value: number) => formatMoney(value, settings, 2);

  if (!results.isPayoffPossible) {
    return (
      <div className="bg-rose-50 border-2 border-rose-100 rounded-3xl p-8 flex flex-col items-center text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mb-4" />
        <h3 className="text-rose-900 font-black text-xl mb-2">{results.failureReason === "over-horizon" ? "Payoff exceeds 50 years" : results.failureReason === "invalid" ? "Invalid inputs" : "Payment Too Low"}</h3>
        <p className="text-rose-700 font-medium max-w-md">
          {results.failureReason === "over-horizon" ? "The balance is not repaid within the 600-month projection limit. Increase your monthly payment to see a complete estimate." : results.failureReason === "invalid" ? "Enter finite, nonnegative values." : "Your payment must be greater than the monthly interest to reduce your balance."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-sm text-slate-600">Assumes a fixed APR, monthly interest, end-of-month payments, and no new purchases or fees. Actual card billing can use daily interest.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="Time to Pay Off"
          value={`${results.monthsToPayOff} Months`}
          icon={<Calendar className="w-5 h-5 text-blue-600" />}
          description={results.monthsToPayOff > 12 ? `${(results.monthsToPayOff / 12).toFixed(1)} years` : 'Less than a year'}
          color="blue"
        />
        <ResultCard
          label="Total Interest"
          value={formatCurrency(results.totalInterest)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          description="Total cost of borrowing"
          color="amber"
        />
        <ResultCard
          label="Total Paid"
          value={formatCurrency(results.totalPaid)}
          icon={<DollarSign className="w-5 h-5 text-emerald-600" />}
          description="Principal plus total interest"
          color="emerald"
        />
        <ResultCard
          label="Interest Ratio"
          value={`${((results.totalPaid > 0 ? results.totalInterest / results.totalPaid : 0) * 100).toFixed(1)}%`}
          icon={<TrendingDown className="w-5 h-5 text-indigo-600" />}
          description="Percentage of total paid that is interest"
          color="indigo"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-8">
        <h3 className="text-slate-900 font-black text-xl mb-6">Payment Targets</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {results.requiredPaymentForTarget?.map((target) => (
            <div key={target.months} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{target.months} Month Payoff</p>
              <p className="text-xl font-black text-slate-900">{formatCurrency(target.payment)}</p>
              <p className="text-[10px] text-slate-500 font-bold mt-1">per month</p>
            </div>
          ))}
        </div>
      </div>
      <AffiliateRecommendation category="credit-card" />
    </div>
  );
}
