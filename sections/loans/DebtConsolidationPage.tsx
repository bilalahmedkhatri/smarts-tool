"use client";

import { useDebtConsolidation } from '@/hooks/useDebtConsolidation';
import { DebtConsolidationSidebar } from './DebtConsolidationSidebar';
import { DebtConsolidationResultsView } from './DebtConsolidationResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import personalLoanContent from '@/lib/data/personal-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function DebtConsolidationPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useDebtConsolidation();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Debt Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Debt Consolidation Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Compare your current debt payments with a new consolidated loan to find your savings.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<DebtConsolidationSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Consolidation Analysis"
                subtitle="Simplify and save"
                description="Use this calculator to see if combining multiple debts into one loan reduces your monthly payment and total interest costs."
              />
              <DebtConsolidationResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={personalLoanContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function DebtConsolidationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <DebtConsolidationPageContent />
    </Suspense>
  );
}
