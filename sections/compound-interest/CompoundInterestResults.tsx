"use client";

import dynamic from 'next/dynamic';
import type { CompoundInterestResults as IResults, CompoundInterestInputs } from '../../lib/compound-interest-utils';
import ResultCard from '../../components/common/ResultCard';
import SectionHeader from '../../components/common/SectionHeader';
import { useSettings, formatMoney as formatWithSettings } from '@/context/SettingsContext';
import { TrendingUp, Coins, BarChart3, Timer } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

const CompoundInterestChart = dynamic(() => import('./CompoundInterestChart'), {
  ssr: false,
  loading: () => (
    <div className="h-[350px] flex items-center justify-center">
      <div className="flex gap-1 items-end h-16">
        {[40, 60, 45, 80, 55, 90, 70].map((h, i) => (
          <div
            key={i}
            className="w-5 bg-indigo-200 rounded-t animate-pulse"
            style={{ '--bar-height': `${h}%`, height: 'var(--bar-height)' } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  ),
});

interface CompoundInterestResultsProps {
  results: IResults;
  inputs: CompoundInterestInputs;
}

export function CompoundInterestResults({ results, inputs }: CompoundInterestResultsProps) {
  const { settings } = useSettings();
  const formatMoney = (value: number) => formatWithSettings(value, settings, 2);

  const growthMultiple = results.totalContributions > 0
    ? (results.endBalance / results.totalContributions).toFixed(1)
    : '0';

  const interestPercent = results.endBalance > 0
    ? Math.round((results.totalInterest / results.endBalance) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Your Growth Projection"
        subtitle={`${inputs.initialInvestment.toLocaleString()} initial investment · ${inputs.monthlyContribution.toLocaleString()}/month · ${inputs.interestRate}% · ${inputs.years} years · ${inputs.compoundingFrequency} compounding`}
      />

      <p className="text-sm text-slate-600">Monthly deposits are modeled at month end using an equivalent monthly return for the selected compounding frequency. Returns are illustrative and exclude fees, taxes and inflation.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="End Balance"
          value={formatMoney(results.endBalance)}
          subtitle="Estimated total"
          icon={<TrendingUp className="w-5 h-5 text-indigo-600" />}
          trend={{ value: `${growthMultiple}x growth`, isPositive: true }}
          highlight
        />
        <ResultCard
          label="Total Contributions"
          value={formatMoney(results.totalContributions)}
          subtitle="Money you invested"
          icon={<Coins className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Interest Earned"
          value={formatMoney(results.totalInterest)}
          subtitle="Growth from returns"
          icon={<BarChart3 className="w-5 h-5 text-emerald-600" />}
          trend={{ value: `${interestPercent}% of total`, isPositive: true }}
        />
        <ResultCard
          label="Compounding"
          value={inputs.compoundingFrequency}
          subtitle="Frequency selected"
          icon={<Timer className="w-5 h-5 text-blue-600" />}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Growth Over Time</h3>
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-indigo-500 rounded inline-block" />Balance
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-px bg-slate-400 inline-block border-t-2 border-dashed border-slate-400" />Contributions
            </span>
          </div>
        </div>
        <div className="h-[320px] w-full">
          <CompoundInterestChart data={results.yearlyBreakdown} />
      </div>
      <AffiliateRecommendation category="investing" />
    </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Compound Magic</p>
              <h3 className="text-xl font-bold">
                Your money multiplied by{' '}
                <span className="text-indigo-400">{growthMultiple}x</span>
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                {interestPercent}% of your final balance comes from interest, not your own contributions.
              </p>
            </div>
            <div className="text-left sm:text-right shrink-0">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Projected Interest Earned</p>
              <p className="text-3xl font-bold text-emerald-400">{formatMoney(results.totalInterest)}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
