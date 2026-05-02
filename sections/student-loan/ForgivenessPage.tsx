"use client";

import { useStudentLoanForgiveness } from '../../hooks/useStudentLoanForgiveness';
import { ForgivenessSidebar } from './ForgivenessSidebar';
import { ForgivenessResultsView } from './ForgivenessResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import studentLoanContent from '@/lib/data/student-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function ForgivenessPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanForgiveness();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Forgiveness Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Student Loan Forgiveness Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your payments and potential discharge amount under SAVE, PSLF, and IDR plans.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<ForgivenessSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Forgiveness Estimation"
                subtitle="Project your path to debt freedom"
                description="Determine how much you might have forgiven through federal programs like Public Service Loan Forgiveness (PSLF) or Income-Driven Repayment (IDR) plans like SAVE."
              />
              <ForgivenessResultsView results={results} />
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

export default function ForgivenessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <ForgivenessPageContent />
    </Suspense>
  );
}
