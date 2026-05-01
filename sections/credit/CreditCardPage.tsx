"use client";

import { useCreditCardCalculator } from '../../hooks/useCreditCardCalculator';
import { CreditCardSidebar } from './CreditCardSidebar';
import { CreditCardResultsView } from './CreditCardResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import creditCardContent from '@/lib/data/credit-card-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

function CreditCardPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCreditCardCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Card Data...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto  pt-8">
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
            <GenericSEO content={creditCardContent as SEOContent} />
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
