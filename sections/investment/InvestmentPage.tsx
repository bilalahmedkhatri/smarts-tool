"use client";

import { useInvestmentCalculator } from '../../hooks/useInvestmentCalculator';
import { InvestmentSidebar } from './InvestmentSidebar';
import { InvestmentResults } from './InvestmentResults';
import { Suspense } from 'react';

function InvestmentCalculatorContent() {
  const { inputs, results, updateInputs, isLoaded } = useInvestmentCalculator();

  if (!isLoaded) return null;

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Investment Growth Calculator
        </h1>
        <p className="text-slate-500 mt-2 font-medium">Project your future wealth with our compound interest estimator.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sidebar / Inputs */}
        <div className="lg:col-span-4 order-2 lg:order-1">
          <InvestmentSidebar
            inputs={inputs}
            onUpdate={updateInputs}
          />
        </div>

        {/* Results Area */}
        <div className="lg:col-span-8 order-1 lg:order-2">
          <InvestmentResults results={results} />
        </div>
      </div>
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
