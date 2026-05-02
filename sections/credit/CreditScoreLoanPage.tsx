"use client";

import { useCreditScoreLoanCalculator } from '@/hooks/useCreditScoreLoanCalculator';
import { CreditScoreLoanSidebar } from './CreditScoreLoanSidebar';
import { CreditScoreLoanResultsView } from './CreditScoreLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import creditCardContent from '@/lib/data/credit-card-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function CreditScoreLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCreditScoreLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Analyzing Credit Odds...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Loan Calculator by Credit Score
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate interest rates and loan approval likelihood based on your current credit tier.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<CreditScoreLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Financing Analysis"
                subtitle="Know your borrowing power"
                description="Your credit score is the primary driver of your interest rate. Use this tool to see how different scores impact your monthly payment and find the best financing strategy for your profile."
              />
              <CreditScoreLoanResultsView results={results} />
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

export default function CreditScoreLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <CreditScoreLoanPageContent />
    </Suspense>
  );
}
