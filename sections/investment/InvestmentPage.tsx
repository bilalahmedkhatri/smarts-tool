"use client";

import { useInvestmentCalculator } from '../../hooks/useInvestmentCalculator';
import { InvestmentSidebar } from './InvestmentSidebar';
import { InvestmentResults } from './InvestmentResults';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';

function InvestmentCalculatorContent() {
  const { inputs, results, updateInputs, isLoaded } = useInvestmentCalculator();

  if (!isLoaded) return null;

  const { settings } = useSettings();

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Investment Growth Calculator
        </h1>
        <p className="text-slate-500 mt-2 font-medium">Project your future wealth with our compound interest estimator.</p>
      </div>

      <ResponsiveCalculatorLayout
        sidebar={
          <InvestmentSidebar
            inputs={inputs}
            onUpdate={updateInputs}
          />
        }
        results={<InvestmentResults results={results} />}
        seo={!settings.expertMode ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm mt-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Mastering Compound Interest</h2>
            <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
              <p>Compound interest is the interest on a loan or deposit calculated based on both the initial principal and the accumulated interest from previous periods.</p>
              <p>To maximize your investment growth, consider three key factors: time, consistency, and rate of return. Starting early allows your money more time to compound, while regular contributions help build your principal faster.</p>
            </div>
          </div>
        ) : undefined}
      />
    </div>
  );
}

export default function InvestmentPage() {
  return (
    <Suspense fallback={
      <div className="max-w-screen-2xl mx-auto px-4 py-12">
        <div className="animate-pulse flex flex-col gap-8">
          <div className="h-8 bg-slate-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 h-[600px] bg-slate-100 rounded-2xl"></div>
            <div className="lg:col-span-8 h-[600px] bg-slate-100 rounded-2xl"></div>
          </div>
        </div>
      </div>
    }>
      <InvestmentCalculatorContent />
    </Suspense>
  );
}
