"use client";

import dynamic from 'next/dynamic';
import type { RetirementOpportunityCostResults as IResults, RetirementOpportunityCostInputs } from '../../lib/retirement-opportunity-cost-utils';
import ResultCard from '../../components/common/ResultCard';
import SectionHeader from '../../components/common/SectionHeader';
import { useSettings } from '@/context/SettingsContext';
import { TrendingUp, Coins, BarChart3, AlertCircle } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

const RetirementOpportunityCostChart = dynamic(() => import('./RetirementOpportunityCostChart'), {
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

interface RetirementOpportunityCostResultsProps {
  results: IResults;
  inputs: RetirementOpportunityCostInputs;
}

export function RetirementOpportunityCostResults({ results, inputs }: RetirementOpportunityCostResultsProps) {
  const { formatMoney } = useSettings();

  const diff = Math.abs(results.totalLateValue - results.totalEarlyValue);
  const diffPercent = results.totalEarlyValue > 0
    ? (diff / (results.lateWins ? results.totalEarlyValue : results.totalLateValue)) * 100
    : 0;

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Opportunity Cost Projection"
        subtitle={`Early claim at ${inputs.earlyClaimAge} vs Late claim at ${inputs.lateClaimAge} · ${inputs.marketReturnRate}% return rate · Life expectancy: ${inputs.lifeExpectancy} years`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Early Strategy Total"
          value={formatMoney(results.totalEarlyValue)}
          subtitle={`Total value by age ${inputs.lifeExpectancy}`}
          icon={<Coins className="w-5 h-5 text-indigo-600" />}
          highlight={!results.lateWins}
        />
        <ResultCard
          label="Late Strategy Total"
          value={formatMoney(results.totalLateValue)}
          subtitle={`Total value by age ${inputs.lifeExpectancy}`}
          icon={<TrendingUp className="w-5 h-5 text-emerald-600" />}
          highlight={results.lateWins}
        />
        <ResultCard
          label="Difference"
          value={formatMoney(diff)}
          subtitle={results.lateWins ? "Waiting pays off" : "Claiming early pays off"}
          icon={<BarChart3 className="w-5 h-5 text-blue-600" />}
          trend={{ value: `${diffPercent.toFixed(1)}% difference`, isPositive: true }}
        />
        <ResultCard
          label="Crossover Age"
          value={results.crossoverAge ? results.crossoverAge.toString() : 'None'}
          subtitle="When late strategy overtakes"
          icon={<AlertCircle className="w-5 h-5 text-amber-600" />}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Lifetime Value Over Time</h3>
          <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-indigo-500 rounded inline-block" />Early Strategy
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-emerald-500 rounded inline-block" />Late Strategy
            </span>
          </div>
        </div>
        <div className="h-[320px] w-full">
          <RetirementOpportunityCostChart data={results.yearlyData} />
        </div>
        <AffiliateRecommendation category="investing" />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Verdict</p>
              <h3 className="text-xl font-bold">
                {results.lateWins
                  ? `Waiting until ${inputs.lateClaimAge} is better by `
                  : `Claiming early at ${inputs.earlyClaimAge} is better by `}
                <span className={results.lateWins ? "text-emerald-400" : "text-indigo-400"}>
                  {formatMoney(diff)}
                </span>
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                {results.crossoverAge
                  ? `If you live past age ${results.crossoverAge}, waiting becomes the better financial choice.`
                  : `With a ${inputs.marketReturnRate}% return, taking benefits early always wins across your life expectancy.`}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
