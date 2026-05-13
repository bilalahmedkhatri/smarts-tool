"use client";

import { RetirementResults } from '../../lib/retirement-utils';
import ResultCard from '../../components/common/ResultCard';
import { Landmark, TrendingUp, DollarSign, Wallet } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface RetirementResultsViewProps {
  results: RetirementResults;
}

export function RetirementResultsView({ results }: RetirementResultsViewProps) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { 
      style: 'currency', 
      currency: 'USD',
      maximumFractionDigits: 0 
    }).format(val);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="Estimated Nest Egg"
          value={formatCurrency(results.totalSavingsAtRetirement)}
          icon={<Landmark className="w-5 h-5 text-blue-600" />}
          description={`Total savings at age ${results.yearsToInvest + 30}`} // Simplified, should pass ages if needed
          color="blue"
        />
        <ResultCard
          label="Today's Buying Power"
          value={formatCurrency(results.totalSavingsInflationAdjusted)}
          icon={<TrendingUp className="w-5 h-5 text-amber-600" />}
          description="Adjusted for inflation"
          color="amber"
        />
        <ResultCard
          label="Estimated Monthly Income"
          value={formatCurrency(results.estimatedMonthlyIncome)}
          icon={<Wallet className="w-5 h-5 text-emerald-600" />}
          description="Using the 4% safe withdrawal rule"
          color="emerald"
        />
        <ResultCard
          label="Investment Gains"
          value={formatCurrency(results.totalInterestEarned)}
          icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
          description="Total return on your contributions"
          color="indigo"
        />
      </div>

      <div className="bg-blue-50 border-2 border-blue-100 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Landmark className="w-32 h-32 text-blue-600 rotate-12" />
        </div>
        <div className="relative z-10">
          <h3 className="text-blue-900 font-black text-xl mb-4 flex items-center gap-2">
            <Landmark className="w-6 h-6" />
            Retirement Income Projection
          </h3>
          <p className="text-blue-800 font-medium max-w-2xl mb-6">
            With a projected nest egg of <strong>{formatCurrency(results.totalSavingsAtRetirement)}</strong>, you could potentially withdraw <strong>{formatCurrency(results.estimatedMonthlyIncome)}</strong> per month indefinitely, while keeping your principal mostly intact.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Total Contributions</p>
              <p className="text-2xl font-black text-blue-900">{formatCurrency(results.totalContributions)}</p>
            </div>
            <div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Compound Interest Earned</p>
              <p className="text-2xl font-black text-blue-900">{formatCurrency(results.totalInterestEarned)}</p>
            </div>
          </div>
        </div>
      </div>
      <AffiliateRecommendation category="retirement" />
    </div>
  );
}
