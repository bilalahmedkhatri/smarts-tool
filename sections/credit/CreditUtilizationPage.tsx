"use client";

import { useCreditUtilizationCalculator } from '@/hooks/useCreditUtilizationCalculator';
import { CreditUtilizationSidebar } from './CreditUtilizationSidebar';
import { CreditUtilizationResultsView } from './CreditUtilizationResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import creditCardContent from '@/lib/data/credit-card-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function CreditUtilizationPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCreditUtilizationCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Calculating Score Impact...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Credit Utilization Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">See how your credit card balances affect your credit score and find your target limits.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<CreditUtilizationSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Utilization Analysis"
                subtitle="Manage your score factors"
                description="Your utilization ratio accounts for roughly 30% of your FICO score. Use this tool to track your current ratio across all cards and see exactly what balance you need to hit for a better score."
              />
              <CreditUtilizationResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={creditCardContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function CreditUtilizationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <CreditUtilizationPageContent />
    </Suspense>
  );
}
