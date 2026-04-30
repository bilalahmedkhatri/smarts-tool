"use client";

import { RefinanceResults } from '../../lib/refinance-utils';
import ResultCard from '../../components/common/ResultCard';
import { DollarSign, ArrowDownCircle, TrendingDown, Clock } from 'lucide-react';

interface RefinanceResultsViewProps {
  results: RefinanceResults;
}

export function RefinanceResultsView({ results }: RefinanceResultsViewProps) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="New Monthly Payment"
          value={formatCurrency(results.newMonthlyPayment)}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
          description="Your projected principal & interest"
          color="blue"
        />
        <ResultCard
          label="Monthly Savings"
          value={formatCurrency(results.monthlySavings)}
          icon={<ArrowDownCircle className={`w-5 h-5 ${results.monthlySavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}`} />}
          description={results.monthlySavings >= 0 ? "Reduction in monthly cost" : "Increase in monthly cost"}
          color={results.monthlySavings >= 0 ? "emerald" : "rose"}
        />
        <ResultCard
          label="Total Interest Savings"
          value={formatCurrency(results.totalInterestSavings)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          description="Over the life of the new loan"
          color="amber"
        />
        <ResultCard
          label="Break-Even Point"
          value={results.breakEvenMonths === Infinity ? 'Never' : `${results.breakEvenMonths} Months`}
          icon={<Clock className="w-5 h-5 text-indigo-600" />}
          description={results.breakEvenMonths !== Infinity ? `${(results.breakEvenMonths / 12).toFixed(1)} years` : 'Costs exceed savings'}
          color="indigo"
        />
      </div>

      {results.netSavings > 0 && (
        <div className="bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <TrendingDown className="w-32 h-32 text-emerald-600 rotate-12" />
          </div>
          <div className="relative z-10">
            <h3 className="text-emerald-900 font-black text-xl mb-4 flex items-center gap-2">
              <TrendingDown className="w-6 h-6" />
              Net Lifetime Savings
            </h3>
            <p className="text-emerald-800 font-medium max-w-2xl mb-6">
              After paying back the <strong>{formatCurrency(results.totalInterestSavings - results.netSavings)}</strong> in refinancing costs, your net savings over the life of the loan will be <strong>{formatCurrency(results.netSavings)}</strong>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
