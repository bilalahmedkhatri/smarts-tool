"use client";

import { useRothIraCalculator } from '@/hooks/useRothIraCalculator';
import { RothIraSidebar } from './RothIraSidebar';
import { RothIraResultsView } from './RothIraResults';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import { iraLimit } from '@/lib/tax/retirement-limits';
import { retirementProjectionSEO } from '@/lib/tax/retirement-seo';
import GenericSEO from '@/components/common/GenericSEO';

function RothIraPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useRothIraCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Building Your Portfolio...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className=" pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Roth IRA Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Illustrate retirement growth in USD. Qualified withdrawals may be tax-free; this is not an eligibility or tax calculation.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={<RothIraSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={<>
            {inputs.annualContribution > iraLimit(inputs.taxYear, inputs.currentAge) && <p role="status" className="lg:hidden bg-rose-50 text-rose-800 rounded-xl p-4 text-sm">The entered contribution exceeds the general {inputs.taxYear} IRA limit. This projection is hypothetical and does not establish eligibility.</p>}
            <RothIraResultsView results={results} retirementAge={inputs.retirementAge} />
          </>}
          seo={!settings.expertMode ? (
            <GenericSEO content={retirementProjectionSEO} />
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function RothIraPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <RothIraPageContent />
    </Suspense>
  );
}
