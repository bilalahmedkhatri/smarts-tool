"use client";

import { useAutoLoanCalculator } from '../../hooks/useAutoLoanCalculator';
import { AutoLoanSidebar } from './AutoLoanSidebar';
import { AutoLoanResultsView } from './AutoLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import autoLoanContent from '@/lib/data/auto-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function AutoLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useAutoLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Auto Loan Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Auto Loan Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate monthly car payments, including taxes and trade-ins.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<AutoLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Financing Analysis"
                subtitle="Know your monthly commitment"
                description="Use this calculator to determine your monthly car payments. Account for trade-in values, down payments, and sales tax to get a complete picture of your vehicle financing."
              />
              <AutoLoanResultsView results={results} />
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

export default function AutoLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <AutoLoanPageContent />
    </Suspense>
  );
}
