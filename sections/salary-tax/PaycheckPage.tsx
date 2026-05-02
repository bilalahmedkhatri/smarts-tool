"use client";

import { usePaycheckCalculator } from '@/hooks/usePaycheckCalculator';
import { PaycheckSidebar } from './PaycheckSidebar';
import { PaycheckResultsView } from './PaycheckResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import taxContent from '@/lib/data/tax-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function PaycheckPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = usePaycheckCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Calculating Take-Home...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Paycheck Take-Home Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your net salary and per-paycheck earnings after federal and FICA taxes.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<PaycheckSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Earnings Analysis"
                subtitle="Know your true income"
                description="Use this calculator to see exactly how much you'll take home each payday. Factor in your filing status and pay frequency for a precise budget-ready estimate."
              />
              <PaycheckResultsView results={results} />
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

export default function PaycheckPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <PaycheckPageContent />
    </Suspense>
  );
}
