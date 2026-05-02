"use client";

import { useBalanceTransferCalculator } from '@/hooks/useBalanceTransferCalculator';
import { BalanceTransferSidebar } from './BalanceTransferSidebar';
import { BalanceTransferResultsView } from './BalanceTransferResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import creditCardContent from '@/lib/data/credit-card-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function BalanceTransferPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useBalanceTransferCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Analyzing Transfer Math...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Balance Transfer Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">See how much interest you can save by moving high-interest debt to a 0% APR offer.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<BalanceTransferSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Transfer Analysis"
                subtitle="Evaluate your 0% APR potential"
                description="Compare your current credit card interest costs against a new balance transfer offer. Factor in transfer fees and promotional periods to see the true net savings."
              />
              <BalanceTransferResultsView results={results} />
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

export default function BalanceTransferPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <BalanceTransferPageContent />
    </Suspense>
  );
}
