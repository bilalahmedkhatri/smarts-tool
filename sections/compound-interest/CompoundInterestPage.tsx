"use client";

import { useCompoundInterestCalculator } from '../../hooks/useCompoundInterestCalculator';
import { CompoundInterestSidebar } from './CompoundInterestSidebar';
import { CompoundInterestResults } from './CompoundInterestResults';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

const seoContent: SEOContent = {
  title: 'Compound Interest Calculator',
  valueProposition: 'See how different compounding frequencies affect your investment growth over time.',
  keyFeatures: [
    'Daily, monthly, quarterly, and annual compounding',
    'Year-by-year growth breakdown',
    'Visual chart comparing balance vs contributions',
    'End-of-month contributions with nominal return assumptions',
  ],
  educationalSections: [
    {
      title: 'The Eighth Wonder of the World',
      content:
        'Albert Einstein reportedly called compound interest "the eighth wonder of the world." Whether he said it or not, the math is undeniable. Compound interest is the process where your money earns interest, and then that interest earns interest on itself. Over long periods, this creates exponential growth that far outpaces simple interest. The key variables are time, rate of return, and compounding frequency - all of which you can adjust in this calculator.',
    },
    {
      title: 'Compounding Frequency: Why It Matters',
      content:
        'The frequency at which interest compounds has a meaningful impact on your total returns. Daily compounding yields slightly more than monthly, which yields more than quarterly, which yields more than annual compounding. While the differences are small over a single year, they compound (literally) into significant sums over decades. This calculator lets you select and compare all four frequencies so you can see the impact for yourself.',
    },
  ],
  proTips: [
    {
      tag: 'Start Early',
      text: 'The single biggest factor in compound interest is time. Starting 5 years earlier can more than double your final balance, even with smaller contributions.',
    },
    {
      tag: 'Frequency Matters',
      text: 'Daily compounding vs annual compounding can add years of extra growth over a 30-year period. Choose accounts that compound more frequently when possible.',
    },
  ],
  faqs: [
    {
      question: 'What is compound interest?',
      answer:
        'Compound interest is interest earned on both your original principal and on the accumulated interest from previous periods. Unlike simple interest, which only earns on the principal, compound interest grows exponentially because your interest starts earning interest itself.',
    },
    {
      question: 'What is the difference between daily, monthly, quarterly, and annual compounding?',
      answer:
        'The difference is how often the interest is calculated and added to your principal. Daily compounding calculates interest 365 times per year, monthly does it 12 times, quarterly 4 times, and annually once. More frequent compounding results in slightly higher returns because interest starts earning interest sooner.',
    },
    {
      question: 'How do monthly contributions affect compound interest?',
      answer:
        'Regular monthly contributions dramatically amplify the power of compound interest. Each contribution starts earning modeled returns after its end-of-month deposit, and over time, the returns on those contributions compound as well. Consistent contributions are often more impactful than the initial lump sum.',
    },
  ],
};

function CompoundInterestContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useCompoundInterestCalculator();

  if (!isLoaded) return null;

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className=" pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Compound Interest Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            See how your money grows with daily, monthly, quarterly, or annual compounding.
          </p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<CompoundInterestSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={<CompoundInterestResults results={results} inputs={inputs} />}
          seo={
            !settings.expertMode ? <GenericSEO content={seoContent} /> : undefined
          }
        />
      </div>
    </main>
  );
}

export default function CompoundInterestPage() {
  return (
    <Suspense
      fallback={
        <div className=" px-4 py-12">
          <div className="animate-pulse flex flex-col gap-8">
            <div className="h-8 bg-slate-200 rounded w-1/4" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 h-[600px] bg-slate-100 rounded-2xl" />
              <div className="lg:col-span-8 h-[600px] bg-slate-100 rounded-2xl" />
            </div>
          </div>
        </div>
      }
    >
      <CompoundInterestContent />
    </Suspense>
  );
}
