"use client";

import { useFour01kCalculator } from '@/hooks/useFour01kCalculator';
import { Four01kSidebar } from './Four01kSidebar';
import { Four01kResultsView } from './Four01kResults';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import investingContent from '@/lib/data/investing-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function Four01kPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useFour01kCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading 401(k) Planner...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            401(k) Retirement Planner
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Project your future wealth based on salary, contributions, and employer matching.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<Four01kSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={<Four01kResultsView results={results} inputs={inputs} />}
          seo={!settings.expertMode ? (
            <GenericSEO content={investingContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function Four01kPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <Four01kPageContent />
    </Suspense>
  );
}
