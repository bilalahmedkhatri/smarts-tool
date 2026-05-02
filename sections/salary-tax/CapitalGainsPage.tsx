"use client";

import { useCapitalGainsCalculator } from '@/hooks/useCapitalGainsCalculator';
import { CapitalGainsSidebar } from './CapitalGainsSidebar';
import { CapitalGainsResultsView } from './CapitalGainsResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import taxContent from '@/lib/data/tax-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function CapitalGainsPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCapitalGainsCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Analyzing Asset Gains...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Capital Gains Tax Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your tax liability on stocks, crypto, and real estate sales for 2026.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<CapitalGainsSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Tax Analysis"
                subtitle="Optimize your exit strategy"
                description="Compare short-term vs long-term tax rates to see how much you keep after the IRS takes its share. Factor in your annual income for a precise estimate."
              />
              <CapitalGainsResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={taxContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function CapitalGainsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <CapitalGainsPageContent />
    </Suspense>
  );
}
