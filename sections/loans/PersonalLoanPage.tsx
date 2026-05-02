"use client";

import { usePersonalLoanCalculator } from '@/hooks/usePersonalLoanCalculator';
import { PersonalLoanSidebar } from './PersonalLoanSidebar';
import { PersonalLoanResultsView } from './PersonalLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import personalLoanContent from '@/lib/data/personal-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function PersonalLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = usePersonalLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Personal Loan Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Personal Loan Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate monthly payments, APR, total interest, and repayment cost.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<PersonalLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Loan Analysis"
                subtitle="Know your monthly commitment"
                description="Use this calculator to determine your monthly personal loan payments. Compare different interest rates and terms to find the best financing option for your needs."
              />
              <PersonalLoanResultsView results={results} />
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

export default function PersonalLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <PersonalLoanPageContent />
    </Suspense>
  );
}
