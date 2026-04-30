"use client";

import { useCreditCardCalculator } from '../../hooks/useCreditCardCalculator';
import { CreditCardSidebar } from './CreditCardSidebar';
import { CreditCardResultsView } from './CreditCardResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function CreditCardPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCreditCardCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Card Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Credit Card Payoff Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">See how long it will take to pay off your credit card balance and how much interest you'll save by paying more.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<CreditCardSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Debt Analysis"
                subtitle="Your path to zero balance"
                description="Use this calculator to determine the best strategy for paying off your credit card debt. Explore how different monthly payments affect your payoff timeline and total interest costs."
              />
              <CreditCardResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Mastering Your Credit Card Debt</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Credit card debt is one of the most expensive forms of borrowing due to high interest rates. Developing a clear payoff plan is the first step toward financial freedom.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">The "Snowball" vs. "Avalanche" Methods</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Debt Avalanche:</strong> Pay off the card with the highest interest rate first. This saves you the most money in the long run.</li>
                    <li><strong>Debt Snowball:</strong> Pay off the card with the smallest balance first. This provides quick psychological wins that help keep you motivated.</li>
                  </ul>

                  <h3 className="text-xl font-bold text-slate-800">Why Minimum Payments Are a Trap</h3>
                  <p>
                    Credit card companies usually set minimum payments at 2-3% of your balance. Because interest is charged on the remaining balance every month, paying only the minimum means you're barely touching the principal. This can lead to debt that takes decades to pay off.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Strategies to Speed Up Payoff</h3>
                  <p>
                    Consider a **balance transfer** to a card with 0% introductory APR if you have good credit. Alternatively, a **debt consolidation loan** might offer a lower interest rate than your credit cards, allowing you to pay off the debt faster with a fixed monthly payment.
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

export default function CreditCardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <CreditCardPageContent />
    </Suspense>
  );
}
