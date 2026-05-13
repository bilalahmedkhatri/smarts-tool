"use client";

import { AutoLoanResults } from '../../lib/auto-loan-utils';
import ResultCard from '../../components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Percent, TrendingDown, Receipt } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface AutoLoanResultsViewProps {
  results: AutoLoanResults;
}

export function AutoLoanResultsView({ results }: AutoLoanResultsViewProps) {
  const { formatMoney } = useSettings();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Financing Analysis"
        description="See your monthly payments, total interest, and full cost breakdown."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Monthly Payment"
          value={formatMoney(results.monthlyPayment)}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
          subtitle="Your estimated monthly car payment"
          highlight
        />
        <ResultCard
          label="Total Interest"
          value={formatMoney(results.totalInterest)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          subtitle="Total interest paid over the loan term"
        />
        <ResultCard
          label="Total Loan Amount"
          value={formatMoney(results.totalLoanAmount)}
          icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
          subtitle="Amount financed after down payment and trade-in"
        />
        <ResultCard
          label="Total Out-of-Pocket"
          value={formatMoney(results.totalCost)}
          icon={<Receipt className="w-5 h-5 text-emerald-600" />}
          subtitle="Includes price, tax, and total interest"
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2">Tax & Loan Breakdown</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sales Tax Amount</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.salesTaxAmount)}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Interest % of Cost</p>
              <p className="text-2xl font-black text-white">
                {results.totalCost > 0 ? ((results.totalInterest / results.totalCost) * 100).toFixed(1) : '0'}%
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Loan Cost</p>
              <p className="text-2xl font-black text-white">{formatMoney(results.totalLoanAmount + results.totalInterest)}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
      <AffiliateRecommendation category="auto-loan" />
    </div>
  );
}
