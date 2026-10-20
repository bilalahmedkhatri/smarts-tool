"use client";

import { Suspense } from 'react';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useRetirementOpportunityCost } from '../../hooks/useRetirementOpportunityCost';
import { RetirementOpportunityCostSidebar } from './RetirementOpportunityCostSidebar';
import { RetirementOpportunityCostResults } from './RetirementOpportunityCostResults';

function RetirementOpportunityCostPageContent() {
  const { inputs, results, updateInputs, isLoaded } = useRetirementOpportunityCost();

  if (!isLoaded) {
    return <LoadingPlanner />;
  }

  return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Retirement Opportunity Cost Calculator</h1>
          <p className="text-slate-500 mt-2 font-medium">Compare taking Social Security benefits early and investing them vs. waiting for a larger payout.</p>
        </div>
        
        <ResponsiveCalculatorLayout
          sidebar={
            <RetirementOpportunityCostSidebar 
              inputs={inputs} 
              onUpdate={updateInputs} 
            />
          }
          results={
            <RetirementOpportunityCostResults 
              results={results} 
              inputs={inputs} 
            />
          }
        />
      </div>
  );
}

function LoadingPlanner() {
  return <div role="status" className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Planner...</div>;
}

export default function RetirementOpportunityCostPage() {
  return (
    <Suspense fallback={<LoadingPlanner />}>
      <RetirementOpportunityCostPageContent />
    </Suspense>
  );
}
