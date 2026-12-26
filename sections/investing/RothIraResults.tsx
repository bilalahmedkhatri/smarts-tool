"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { RothIraResults } from '@/hooks/useRothIraCalculator';
import { formatMoney as formatWithSettings, useSettings } from '@/context/SettingsContext';
import { Landmark, PiggyBank, TrendingUp, Clock } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface RothIraResultsViewProps {
  results: RothIraResults;
  retirementAge: number;
}

export function RothIraResultsView({ results, retirementAge }: RothIraResultsViewProps) {
  const { settings } = useSettings();
  const formatMoney = (value: number) => formatWithSettings(value, { ...settings, currency: 'USD' });

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Roth IRA Projection"
        description="Illustrative savings growth; eligibility and qualified distribution rules determine tax treatment."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Projected Nest Egg"
          value={formatMoney(results.balance)}
          subtitle={`At retirement age ${retirementAge}`}
          icon={<Landmark className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Total Contributions"
          value={formatMoney(results.totalContributions)}
          subtitle="Your out-of-pocket savings"
          icon={<PiggyBank className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Projected Investment Growth"
          value={formatMoney(results.totalGrowth)}
          subtitle="Pure investment earnings"
          icon={<TrendingUp className="w-5 h-5 text-emerald-600" />}
        />
        <ResultCard
          label="Investment Horizon"
          value={`${results.years} years`}
          subtitle="Years until retirement"
          icon={<Clock className="w-5 h-5 text-blue-600" />}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">The Roth Benefit</p>
          <h3 className="text-xl font-bold">
            Projected earnings:{' '}
            <span className="text-indigo-400">{formatMoney(results.totalGrowth)}</span>
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            Qualified Roth IRA distributions can be tax-free; nonqualified distributions may incur taxes or penalties. Actual returns and contribution eligibility are not guaranteed.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
      <AffiliateRecommendation category="roth-ira" />
    </div>
  );
}
