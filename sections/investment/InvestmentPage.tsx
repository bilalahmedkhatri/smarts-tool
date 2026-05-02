"use client";

import { useInvestmentCalculator } from '../../hooks/useInvestmentCalculator';
import { InvestmentSidebar } from './InvestmentSidebar';
import { InvestmentResults } from './InvestmentResults';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import investingContent from '@/lib/data/investing-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function InvestmentCalculatorContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useInvestmentCalculator();

  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Investment Growth Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Project your future wealth with our compound interest estimator.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={
            <InvestmentSidebar
              inputs={inputs}
              onUpdate={updateInputs}
            />
          }
          results={<InvestmentResults results={results} />}
          seo={!settings.expertMode ? (
            <GenericSEO content={investingContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function InvestmentPage() {
  return (
    <Suspense fallback={
      <div className="max-w-screen-2xl mx-auto px-4 py-12">
        <div className="animate-pulse flex flex-col gap-8">
          <div className="h-8 bg-slate-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 h-[600px] bg-slate-100 rounded-2xl"></div>
            <div className="lg:col-span-8 h-[600px] bg-slate-100 rounded-2xl"></div>
          </div>
        </div>
      </div>
    }>
      <InvestmentCalculatorContent />
    </Suspense>
  );
}
