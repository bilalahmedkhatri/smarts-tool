"use client";

import { useAutoLoanCalculator } from '../../hooks/useAutoLoanCalculator';
import { AutoLoanSidebar } from './AutoLoanSidebar';
import { AutoLoanResultsView } from './AutoLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function AutoLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useAutoLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Auto Loan Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Auto Loan Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate monthly car payments, including taxes and trade-ins.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<AutoLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Financing Analysis"
                subtitle="Know your monthly commitment"
                description="Use this calculator to determine your monthly car payments. Account for trade-in values, down payments, and sales tax to get a complete picture of your vehicle financing."
              />
              <AutoLoanResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Auto Financing Basics</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Buying a car is a major financial decision. Understanding how your loan terms affect your monthly budget and total cost is essential for making a smart purchase.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">The 20/4/10 Rule</h3>
                  <p>
                    Financial experts often recommend the 20/4/10 rule for car buying:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>20% Down:</strong> Put at least 20% down to avoid being "underwater" (owing more than the car is worth).</li>
                    <li><strong>4-Year Term:</strong> Limit your loan term to 4 years (48 months) to reduce interest costs.</li>
                    <li><strong>10% Income:</strong> Your total car expenses (payment, insurance, fuel) should not exceed 10% of your gross monthly income.</li>
                  </ul>

                  <h3 className="text-xl font-bold text-slate-800">How Trade-ins Impact Your Loan</h3>
                  <p>
                    A trade-in reduces the purchase price of your new vehicle, which in turn reduces the amount of sales tax you pay in many states. If you still owe money on your current car, that amount will be subtracted from your trade-in value, potentially increasing your new loan balance if you have "negative equity."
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

export default function AutoLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <AutoLoanPageContent />
    </Suspense>
  );
}
