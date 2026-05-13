"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { SixOneOneAutoLoanResults } from '@/hooks/useSixOneOneAutoLoan';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Receipt, Percent, TrendingDown } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface SixOneOneAutoLoanResultsViewProps {
  results: SixOneOneAutoLoanResults;
}

export function SixOneOneAutoLoanResultsView({ results }: SixOneOneAutoLoanResultsViewProps) {
  const { formatMoney } = useSettings();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Financing Analysis"
        description="See your estimated monthly payment and total cost for a subprime auto loan."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Monthly Payment"
          value={`${formatMoney(results.monthlyPayment)}`}
          subtitle={`At ~${results.estimatedAPR}% APR`}
          icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Total Cost of Car"
          value={formatMoney(results.totalCost)}
          subtitle="Price + Total Interest"
          icon={<Receipt className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Estimated APR"
          value={`${results.estimatedAPR}%`}
          subtitle="Based on your credit tier"
          icon={<Percent className="w-5 h-5 text-blue-600" />}
        />
        <ResultCard
          label="Total Interest Paid"
          value={formatMoney(results.totalInterest)}
          subtitle="Cost of borrowing"
          icon={<TrendingDown className="w-5 h-5 text-rose-600" />}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Loan Breakdown</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Loan Amount</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.principal)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Interest Paid</p>
              <p className="text-2xl font-black text-rose-400">{formatMoney(results.totalInterest)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated APR</p>
              <p className="text-2xl font-black text-blue-300">{results.estimatedAPR}%</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-amber-300 text-xs font-bold uppercase tracking-widest mb-2">Subprime Tier Note</p>
          <p className="text-slate-300 text-sm mt-1 leading-relaxed">
            With a 611 credit score, you're in the subprime bracket. While rates are higher, consistent on-time payments can help boost your score into the prime tier (661+), qualifying you for much lower rates in the future.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-stone-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
      <AffiliateRecommendation category="auto-loan" />
    </div>
  );
}
