"use client";

import { useStudentLoanCalculator } from '../../hooks/useStudentLoanCalculator';
import { StudentLoanSidebar } from './StudentLoanSidebar';
import { StudentLoanResultsView } from './StudentLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function StudentLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Calculator...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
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
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">How Student Loan Interest Works</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Most student loans use <strong>simple daily interest</strong>. This means interest is calculated based on your principal balance every day. As you pay down your principal, the amount of interest that accrues each day decreases.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">The Power of Extra Payments</h3>
                  <p>
                    When you make a payment larger than your minimum requirement, the extra amount typically goes directly toward your principal balance (after any accrued interest is paid). Reducing your principal faster means less interest will accrue in the future, creating a "snowball effect" that can shave years off your repayment timeline.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Standard vs. Extended Repayment</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Standard Plan:</strong> Fixed payments for up to 10 years. This usually results in the lowest total interest paid.</li>
                    <li><strong>Extended Plan:</strong> Payments for up to 25 years. Lower monthly payments, but significantly more interest over time.</li>
                    <li><strong>Income-Driven:</strong> Payments based on your income, not your balance. These may lead to loan forgiveness after 20-25 years.</li>
                  </ul>
                </div>
              </div>
            </section>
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
