"use client";

import { useLoanComparison } from '../../hooks/useLoanComparison';
import { LoanSidebar } from './LoanSidebar';
import { ComparisonResults } from './ComparisonResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function LoanComparisonPageContent() {
  const {
    loanA, loanB,
    resultsA, resultsB,
    diff,
    updateLoanA, updateLoanB,
    isLoaded
  } = useLoanComparison();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const { settings } = useSettings();

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Side-by-Side Loan Comparison Tool
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Compare two loan scenarios to find the best interest rates and savings.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={
            <LoanSidebar
              loanA={loanA}
              loanB={loanB}
              onUpdateA={updateLoanA}
              onUpdateB={updateLoanB}
            />
          }
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Loan Comparison Tool"
                subtitle="Compare two loan scenarios side-by-side"
                description="Easily compare two different loan options to see which one saves you more money. Adjust interest rates, loan amounts, and terms to find the best deal."
              />
              <ComparisonResults
                resultsA={resultsA}
                resultsB={resultsB}
                diff={diff}
              />
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">How to Compare Loans Effectively</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    When shopping for a loan—whether it's a mortgage, auto loan, or personal loan—the interest rate isn't the only factor. You also need to consider the loan term and any upfront fees.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">1. Compare the Total Interest</h3>
                  <p>
                    A lower monthly payment often comes from a longer loan term, which means you'll pay more in interest over the life of the loan. Always check the "Total Interest" metric to see the true cost.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">2. Watch Out for "Points" and Fees</h3>
                  <p>
                    Some lenders offer lower rates but charge higher upfront fees (points). Use this tool to see if the monthly savings from a lower rate justify the extra upfront cost.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">3. Monthly Cash Flow vs. Long-term Savings</h3>
                  <p>
                    Sometimes the "best" loan is the one that fits your monthly budget, even if it costs slightly more in total. Use the "Monthly Payment" comparison to ensure the loan is sustainable for your current income.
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

export default function LoanComparisonPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoanComparisonPageContent />
    </Suspense>
  );
}
