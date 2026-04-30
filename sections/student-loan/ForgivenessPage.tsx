"use client";

import { useStudentLoanForgiveness } from '../../hooks/useStudentLoanForgiveness';
import { ForgivenessSidebar } from './ForgivenessSidebar';
import { ForgivenessResultsView } from './ForgivenessResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function ForgivenessPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanForgiveness();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Forgiveness Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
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
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Common Forgiveness Programs</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <h3 className="text-xl font-bold text-slate-800">SAVE (Saving on a Valuable Education) Plan</h3>
                  <p>
                    The SAVE plan is the newest income-driven repayment plan. It significantly lowers monthly payments for many borrowers and prevents balances from growing due to unpaid interest. If your monthly payment doesn't cover the interest, the government waives the remaining interest for that month.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Public Service Loan Forgiveness (PSLF)</h3>
                  <p>
                    If you work full-time for a government or non-profit organization, you may qualify for PSLF. This program forgives the remaining balance on your Direct Loans after you have made 120 qualifying monthly payments under a qualifying repayment plan.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Income-Driven Repayment (IDR) Forgiveness</h3>
                  <p>
                    Even if you don't work in public service, most IDR plans (like SAVE, PAYE, and IBR) offer forgiveness of any remaining balance after 20 or 25 years of qualifying payments. Note that the forgiven amount may be considered taxable income depending on current tax laws.
                  </p>
                </div>
              </div>
            </section>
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
