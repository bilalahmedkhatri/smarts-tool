"use client";

import { TrendingDown } from 'lucide-react';

interface SavingsSummaryProps {
  monthly: number;
  interest: number;
  total: number;
}

const formatCurrency = (val: number) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

export default function SavingsSummary({ monthly, interest, total }: SavingsSummaryProps) {
  return (
    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl overflow-hidden relative">
      <div className="relative z-10">
        <h3 className="text-sm font-bold text-indigo-300 uppercase tracking-widest mb-6">Savings Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-2">Monthly Savings</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black text-white">{formatCurrency(Math.abs(monthly))}</span>
              <TrendingDown className={`w-6 h-6 ${monthly < 0 ? 'text-emerald-400' : 'text-red-400'}`} />
            </div>
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-2">Interest Savings</p>
            <p className="text-3xl font-black text-white">{formatCurrency(Math.abs(interest))}</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-2">Lifetime Savings</p>
            <p className="text-3xl font-black text-indigo-400">{formatCurrency(Math.abs(total))}</p>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -mr-32 -mt-32" />
    </div>
  );
}
