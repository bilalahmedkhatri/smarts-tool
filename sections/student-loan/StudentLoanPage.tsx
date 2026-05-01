"use client";

import { useStudentLoanCalculator } from '../../hooks/useStudentLoanCalculator';
import { StudentLoanSidebar } from './StudentLoanSidebar';
import { StudentLoanResultsView } from './StudentLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import studentLoanContent from '@/lib/data/student-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function StudentLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Calculator...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto  pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Student Loan Payment Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your monthly payments and see how extra payments can save you thousands.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<StudentLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Repayment Analysis"
                subtitle="Understand your loan obligation"
                description="Use this calculator to determine your monthly student loan payments based on your loan amount, interest rate, and term. Explore how adding extra monthly payments can help you pay off your debt faster."
              />
              <StudentLoanResultsView results={results} />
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

export default function StudentLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <StudentLoanPageContent />
    </Suspense>
  );
}
