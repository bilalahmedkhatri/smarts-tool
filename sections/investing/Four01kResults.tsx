"use client";

import ResultCard from '@/components/common/ResultCard';
import SectionHeader from '@/components/common/SectionHeader';
import { Four01kResults, Four01kInputs } from '@/hooks/useFour01kCalculator';
import { formatMoney as formatWithSettings, useSettings } from '@/context/SettingsContext';
import { PiggyBank, Building2, TrendingUp, Target } from 'lucide-react';
import AffiliateRecommendation from '@/components/AffiliateRecommendation';

interface Four01kResultsViewProps {
  results: Four01kResults;
  inputs: Four01kInputs;
}

export function Four01kResultsView({ results, inputs }: Four01kResultsViewProps) {
  const { settings } = useSettings();
  const formatMoney = (value: number) => formatWithSettings(value, { ...settings, currency: 'USD' });

  const employerRatio = results.totalEmployerContributions > 0
    ? ((results.totalEmployerContributions / results.balance) * 100).toFixed(0)
    : '0';

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="401(k) Projection"
        description="See how your 401(k) grows with contributions, employer match, and market returns."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <ResultCard
          label="Balance at Retirement"
          value={formatMoney(results.balance)}
          subtitle={`Projected nest egg at age ${inputs.retirementAge}`}
          icon={<TrendingUp className="w-5 h-5 text-indigo-600" />}
          highlight
        />
        <ResultCard
          label="Your Contributions"
          value={formatMoney(results.totalMyContributions)}
          subtitle="Saved from your paychecks"
          icon={<PiggyBank className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Employer Match"
          value={formatMoney(results.totalEmployerContributions)}
          subtitle={`${employerRatio}% of total balance`}
          icon={<Building2 className="w-5 h-5 text-blue-600" />}
          trend={{ value: 'Free money', isPositive: true }}
        />
        <ResultCard
          label="Total Growth"
          value={formatMoney(results.totalGrowth)}
          subtitle="Earnings from investments"
          icon={<Target className="w-5 h-5 text-emerald-600" />}
        />
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <p className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-2">Employer Match Impact</p>
          <h3 className="text-xl font-bold">
            Free money earned:{' '}
            <span className="text-blue-400">{formatMoney(results.totalEmployerContributions)}</span>
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            Your employer contributed {employerRatio}% of your total retirement balance through matching.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full -ml-24 -mb-24 blur-3xl pointer-events-none" />
      </div>
      <AffiliateRecommendation category="401k" />
    </div>
  );
}
