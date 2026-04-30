"use client";

import { AutoLoanResults } from '../../lib/auto-loan-utils';
import ResultCard from '../../components/common/ResultCard';
import { DollarSign, Percent, TrendingDown, Receipt } from 'lucide-react';

interface AutoLoanResultsViewProps {
  results: AutoLoanResults;
}

export function AutoLoanResultsView({ results }: AutoLoanResultsViewProps) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard
          label="Monthly Payment"
          value={formatCurrency(results.monthlyPayment)}
          icon={<DollarSign className="w-5 h-5 text-blue-600" />}
          description="Your estimated monthly car payment"
          color="blue"
        />
        <ResultCard
          label="Total Interest"
          value={formatCurrency(results.totalInterest)}
          icon={<TrendingDown className="w-5 h-5 text-amber-600" />}
          description="Total interest paid over the loan term"
          color="amber"
        />
        <ResultCard
          label="Total Loan Amount"
          value={formatCurrency(results.totalLoanAmount)}
          icon={<DollarSign className="w-5 h-5 text-indigo-600" />}
          description="Amount financed after down payment/trade"
          color="indigo"
        />
        <ResultCard
          label="Total Out-of-Pocket"
          value={formatCurrency(results.totalCost)}
          icon={<Receipt className="w-5 h-5 text-emerald-600" />}
          description="Includes price, tax, and total interest"
          color="emerald"
        />
      </div>

      <div className="bg-slate-50 border-2 border-slate-100 rounded-3xl p-8">
        <h3 className="text-slate-900 font-black text-xl mb-4 flex items-center gap-2">
          <Receipt className="w-6 h-6" />
          Tax & Loan Breakdown
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Sales Tax Amount</p>
            <p className="text-2xl font-black text-slate-900">{formatCurrency(results.salesTaxAmount)}</p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Interest % of Cost</p>
            <p className="text-2xl font-black text-slate-900">
              {results.totalCost > 0 ? ((results.totalInterest / results.totalCost) * 100).toFixed(1) : 0}%
            </p>
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Loan Cost</p>
            <p className="text-2xl font-black text-slate-900">{formatCurrency(results.totalLoanAmount + results.totalInterest)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
