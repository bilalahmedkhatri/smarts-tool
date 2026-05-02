"use client";

import { useStudentLoanRefinance } from '../../hooks/useStudentLoanRefinance';
import { RefinanceSidebar } from './RefinanceSidebar';
import { RefinanceResultsView } from './RefinanceResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import studentLoanContent from '@/lib/data/student-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function RefinancePageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanRefinance();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Refinance Analysis...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Student Loan Refinance Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Compare your current loan against new rates to see how much you could save by refinancing.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<RefinanceSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Refinancing Comparison"
                subtitle="Evaluate your savings potential"
                description="Refinancing involves taking out a new loan with a private lender to pay off your existing student loans. Use this tool to see if a lower interest rate or different term makes financial sense for you."
              />
              <RefinanceResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={studentLoanContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function RefinancePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RefinancePageContent />
    </Suspense>
  );
}
