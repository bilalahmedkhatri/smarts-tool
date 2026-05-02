"use client";

import { useSixOneOneAutoLoan } from '@/hooks/useSixOneOneAutoLoan';
import { SixOneOneAutoLoanSidebar } from './SixOneOneAutoLoanSidebar';
import { SixOneOneAutoLoanResultsView } from './SixOneOneAutoLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import autoLoanContent from '@/lib/data/auto-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function SixOneOneAutoLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useSixOneOneAutoLoan();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Auto Loan Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            611 Credit Score Auto Loan Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate monthly car payments and rates for subprime credit profiles.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<SixOneOneAutoLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Financing Analysis"
                subtitle="Subprime Tier Estimator"
                description="Use this calculator to determine your monthly car payments based on subprime market averages. Account for trade-in values and down payments to see your realistic out-of-pocket costs."
              />
              <SixOneOneAutoLoanResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={autoLoanContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function SixOneOneAutoLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <SixOneOneAutoLoanPageContent />
    </Suspense>
  );
}
