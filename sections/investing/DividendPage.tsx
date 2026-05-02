"use client";

import { useDividendCalculator } from '@/hooks/useDividendCalculator';
import { DividendSidebar } from './DividendSidebar';
import { DividendResultsView } from './DividendResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import investingContent from '@/lib/data/investing-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function DividendPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useDividendCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Calculating Yields...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Dividend Reinvestment Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">See how the "snowball effect" of dividend reinvestment grows your portfolio over time.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<DividendSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Dividend Analysis"
                subtitle="Project your passive income"
                description="Use this calculator to see how different yields and reinvestment strategies impact your long-term wealth. Factor in annual contributions to accelerate your dividend growth."
              />
              <DividendResultsView results={results} years={inputs.yearsToGrow} />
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

export default function DividendPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <DividendPageContent />
    </Suspense>
  );
}
