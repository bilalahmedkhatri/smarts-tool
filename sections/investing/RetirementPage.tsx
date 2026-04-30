"use client";

import { useRetirementCalculator } from '../../hooks/useRetirementCalculator';
import { RetirementSidebar } from './RetirementSidebar';
import { RetirementResultsView } from './RetirementResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function RetirementPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useRetirementCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Planner...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Retirement Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Plan your future with confidence. Estimate your nest egg and potential retirement income.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<RetirementSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Retirement Strategy"
                subtitle="Build your long-term wealth"
                description="Use this tool to project your savings over time. See how different contribution levels and rates of return affect your ability to retire comfortably."
              />
              <RetirementResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Retirement Planning Essentials</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Planning for retirement is one of the most important financial tasks you'll ever undertake. The earlier you start, the more time your money has to grow through the power of compounding.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">The 4% Rule Explained</h3>
                  <p>
                    The 4% rule is a common rule of thumb used to determine how much a retiree should withdraw from their retirement savings each year. The rule suggests that if you withdraw 4% of your initial retirement balance in the first year, and adjust subsequent withdrawals for inflation, your money should last for at least 30 years.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Accounting for Inflation</h3>
                  <p>
                    Inflation reduces the purchasing power of your money over time. While $1 million might seem like a lot today, it will buy significantly less 30 years from now. Our calculator provides an "inflation-adjusted" value to help you understand what your future savings would be worth in today's dollars.
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">Maximizing Your Savings</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Employer Match:</strong> If your employer offers a 401(k) match, contribute at least enough to get the full match. It's essentially "free money."</li>
                    <li><strong>Tax-Advantaged Accounts:</strong> Use Roth IRAs or Traditional IRAs to grow your money with tax benefits.</li>
                    <li><strong>Automate Contributions:</strong> Treat your retirement savings like a recurring bill that must be paid every month.</li>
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

export default function RetirementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RetirementPageContent />
    </Suspense>
  );
}
