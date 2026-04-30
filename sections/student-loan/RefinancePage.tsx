"use client";

import { useStudentLoanRefinance } from '../../hooks/useStudentLoanRefinance';
import { RefinanceSidebar } from './RefinanceSidebar';
import { RefinanceResultsView } from './RefinanceResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function RefinancePageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanRefinance();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Refinance Analysis...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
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
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Should You Refinance?</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Refinancing can be a powerful tool to save money, but it's not the right move for everyone. Here are the key factors to consider:
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Pros of Refinancing</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Lower Interest Rate:</strong> If your credit has improved or market rates have dropped, you could secure a lower rate and save thousands.</li>
                    <li><strong>Single Monthly Payment:</strong> Combine multiple loans into one for easier management.</li>
                    <li><strong>Choose Your Term:</strong> Shorten your term to pay off debt faster or lengthen it to lower your monthly payment.</li>
                  </ul>

                  <h3 className="text-xl font-bold text-slate-800">Cons of Refinancing (Federal Loans)</h3>
                  <p className="text-rose-600 font-bold">
                    Important: Refinancing federal loans into a private loan means you LOSE access to federal benefits:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Income-Driven Repayment (IDR) plans like SAVE.</li>
                    <li>Forgiveness programs like PSLF.</li>
                    <li>Federal deferment and forbearance options.</li>
                    <li>Interest subsidies.</li>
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

export default function RefinancePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RefinancePageContent />
    </Suspense>
  );
}
