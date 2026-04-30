"use client";

import { useRefinanceCalculator } from '../../hooks/useRefinanceCalculator';
import { RefinanceSidebar } from './MortgageRefinanceSidebar';
import { RefinanceResultsView } from './MortgageRefinanceResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function RefinancePageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useRefinanceCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Refi Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Mortgage Refinance Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Compare your current mortgage to new rates and see if refinancing makes sense for you.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<RefinanceSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Refinance Analysis"
                subtitle="Evaluate your potential savings"
                description="Determine if refinancing your mortgage will save you money. Calculate your monthly savings, total interest reduction, and how many months it will take to break even on closing costs."
              />
              <RefinanceResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">The Smart Way to Refinance</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Refinancing can lower your monthly payment and save you thousands in interest over the life of your loan. However, it's important to account for the upfront costs of the new loan.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">What is the Break-Even Point?</h3>
                  <p>
                    The break-even point is the moment when your monthly savings from a lower interest rate finally exceed the costs of getting the new loan (closing costs, appraisal fees, etc.). If you plan to move or sell the home before you reach this point, refinancing might actually lose you money.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Reasons to Refinance</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Lower Your Interest Rate:</strong> The most common reason. Even a 0.5% - 1% drop can be significant.</li>
                    <li><strong>Shorten Your Term:</strong> Move from a 30-year to a 15-year mortgage to pay off your home faster and save on total interest.</li>
                    <li><strong>Switch Loan Types:</strong> Move from an Adjustable-Rate Mortgage (ARM) to a Fixed-Rate Mortgage for stability.</li>
                    <li><strong>Cash-Out Refinance:</strong> Access your home's equity for major expenses or debt consolidation.</li>
                  </ul>

                  <h3 className="text-xl font-bold text-slate-800">Closing Costs to Expect</h3>
                  <p>
                    Refinancing typically costs between 2% and 5% of the loan amount. These costs can include application fees, origination fees, appraisal fees, and title search/insurance.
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

export default function RefinancePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RefinancePageContent />
    </Suspense>
  );
}
