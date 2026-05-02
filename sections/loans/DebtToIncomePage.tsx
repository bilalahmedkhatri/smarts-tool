"use client";

import { useDebtToIncomeCalculator } from '@/hooks/useDebtToIncomeCalculator';
import { DTISidebar } from './DTISidebar';
import { DTIResultsView } from './DTIResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import mortgageContent from '@/lib/data/mortgage-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function DebtToIncomePageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useDebtToIncomeCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Analyzing Debt Ratios...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Debt-to-Income (DTI) Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate your DTI ratio to see if you qualify for a mortgage or personal loan.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<DTISidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Ratio Analysis"
                subtitle="Know your lending profile"
                description="Lenders use your Debt-to-Income ratio to measure your ability to manage monthly payments. A lower DTI indicates a lower risk to lenders and increases your approval odds."
              />
              <DTIResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={mortgageContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function DebtToIncomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <DebtToIncomePageContent />
    </Suspense>
  );
}
