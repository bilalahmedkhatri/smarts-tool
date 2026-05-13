"use client";

import { TrendingDown, ArrowUp } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';

interface SavingsSummaryProps {
  bestTotalCost: number;
  worstTotalCost: number;
  bestId: string;
}

export default function SavingsSummary({ bestTotalCost, worstTotalCost, bestId }: SavingsSummaryProps) {
  const { formatMoney } = useSettings();
  const savings = worstTotalCost - bestTotalCost;

  if (savings <= 0) return null;

  return (
    <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
      <div className="relative z-10">
        <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Savings Analysis</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-2">Best Scenario</p>
            <p className="text-2xl font-black text-white">Scenario {bestId}</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-2">Lifetime Savings</p>
            <p className="text-2xl font-black text-indigo-400">{formatMoney(savings)}</p>
          </div>
          <div className="flex items-end gap-3">
            <TrendingDown className="w-6 h-6 text-emerald-400" />
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase mb-1">Savings vs Others</p>
              <p className="text-lg font-bold text-emerald-400">Choose Scenario {bestId}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
    </div>
  );
}
