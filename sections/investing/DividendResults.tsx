"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { DividendResults } from '@/hooks/useDividendCalculator';
import { useSettings } from '@/context/SettingsContext';
import { TrendingUp, Coins, BarChart3, Wallet } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface DividendResultsViewProps {
  results: DividendResults;
  years: number;
}

export function DividendResultsView({ results, years }: DividendResultsViewProps) {
  const { formatMoney } = useSettings();

  const yieldOnCost = results.totalContributions > 0
    ? ((results.finalAnnualDividend / results.totalContributions) * 100).toFixed(1)
    : '0';

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Dividend Analysis"
        description="See how dividend reinvestment grows your portfolio and passive income over time."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Final Portfolio Value"
          value={formatMoney(results.balance)}
          subtitle={`After ${years} years of growth`}
          icon={<TrendingUp className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Annual Dividend Income"
          value={formatMoney(results.finalAnnualDividend)}
          subtitle="Projected yearly cash flow"
          icon={<Coins className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Total Principal Invested"
          value={formatMoney(results.totalContributions)}
          subtitle="Initial + annual additions"
          icon={<Wallet className="w-5 h-5 text-blue-600" />}
        />
        <ResultCard
          label="Total Dividends Earned"
          value={formatMoney(results.totalDividends)}
          subtitle={`${yieldOnCost}% yield on cost`}
          icon={<BarChart3 className="w-5 h-5 text-emerald-600" />}
          trend={{ value: 'Passive income', isPositive: true }}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest mb-2">The DRIP Advantage</p>
          <h3 className="text-xl font-bold">
            Annual passive income:{' '}
            <span className="text-emerald-400">{formatMoney(results.finalAnnualDividend)}</span>
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            By reinvesting dividends, your shares multiply - producing more dividends each year without additional capital.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
      <AffiliateRecommendation category="investing" />
    </div>
  );
}
