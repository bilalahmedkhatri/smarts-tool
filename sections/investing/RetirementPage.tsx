"use client";

import { useRetirementCalculator } from '../../hooks/useRetirementCalculator';
import { RetirementSidebar } from './RetirementSidebar';
import { RetirementResultsView } from './RetirementResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import investingContent from '@/lib/data/investing-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function RetirementPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useRetirementCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Planner...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto  pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Retirement Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Plan your future with confidence. Estimate your nest egg and potential retirement income.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<RetirementSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Retirement Strategy"
                subtitle="Build your long-term wealth"
                description="Use this tool to project your savings over time. See how different contribution levels and rates of return affect your ability to retire comfortably."
              />
              <RetirementResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={investingContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function RetirementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RetirementPageContent />
    </Suspense>
  );
}
