"use client";

import { ForgivenessResults } from '../../lib/student-loan-utils';
import ResultCard from '../../components/common/ResultCard';
import { Gift, Calendar, Wallet } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import CurrencyIcon from '@/components/common/CurrencyIcon';

interface ForgivenessResultsViewProps {
  results: ForgivenessResults;
}

export function ForgivenessResultsView({ results }: ForgivenessResultsViewProps) {
  const { formatMoney } = useSettings();
  const formatCurrency = formatMoney;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="Estimated Monthly Payment"
          value={formatCurrency(results.monthlyPayment)}
          icon={<Wallet className="w-5 h-5 text-blue-600" />}
          description="Based on your discretionary income"
          color="blue"
        />
        <ResultCard
          label="Total Amount to be Paid"
          value={formatCurrency(results.totalPaid)}
          icon={<CurrencyIcon className="w-5 h-5 text-amber-600" />}
          description="Sum of all payments until forgiveness"
          color="amber"
        />
        <ResultCard
          label="Amount Forgiven"
          value={formatCurrency(results.amountForgiven)}
          icon={<Gift className="w-5 h-5 text-emerald-600" />}
          description="Estimated balance remaining at discharge"
          color="emerald"
        />
        <ResultCard
          label="Time to Forgiveness"
          value={`${results.monthsToForgiveness / 12} Years`}
          icon={<Calendar className="w-5 h-5 text-indigo-600" />}
          description="Required period of qualifying payments"
          color="indigo"
        />
      </div>

      {results.amountForgiven > 0 ? (
        <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Gift className="w-32 h-32 text-emerald-600 rotate-12" />
          </div>
          <div className="relative z-10">
            <h3 className="text-emerald-900 font-black text-xl mb-4 flex items-center gap-2">
              <Gift className="w-6 h-6" />
              High Forgiveness Potential
            </h3>
            <p className="text-emerald-800 font-medium max-w-2xl">
              Based on your current income and loan balance, you are on track to have <strong>{formatCurrency(results.amountForgiven)}</strong> of your debt forgiven after {results.monthsToForgiveness / 12} years of qualifying payments.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 border-2 border-slate-100 rounded-3xl p-8">
          <h3 className="text-slate-900 font-black text-xl mb-4 flex items-center gap-2">
            <CurrencyIcon className="w-6 h-6" />
            Full Payoff Likely
          </h3>
          <p className="text-slate-600 font-medium max-w-2xl">
            Based on your income, your calculated monthly payments are high enough that you will likely pay off your balance in full before reaching the forgiveness threshold.
          </p>
        </div>
      )}
    </div>
  );
}
