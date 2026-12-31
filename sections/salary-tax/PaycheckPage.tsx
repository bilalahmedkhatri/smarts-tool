"use client";

import { usePaycheckCalculator } from '@/hooks/usePaycheckCalculator';
import { PaycheckSidebar } from './PaycheckSidebar';
import { PaycheckResultsView } from './PaycheckResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import StateDirectoryGrid from '@/components/tax/StateDirectoryGrid';

function PaycheckPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs } = usePaycheckCalculator();

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className=" pt-8">
        <div className="mb-6 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Paycheck Take-Home Calculator (2026–2027)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate federal-only take-home pay using 2026 or 2027 tables. State and local taxes and other payroll deductions are not included.</p>
        </div>

        <EditorialTrustBar
          lastUpdated="December 2026"
          authorName="Elena Rostova"
          authorRole="Tax Strategy Analyst & CPA Associate"
          authorHref="/contributors/elena-rostova"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule="2026–2027 federal annualized planning estimates, not official withholding"
        />

        <ResponsiveCalculatorLayout
          sidebar={<PaycheckSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Earnings Analysis"
                subtitle="Federal-only planning estimate"
                description="Estimate annual federal tax and FICA using your filing status, then average across your pay periods. Actual payroll withholding and other deductions can differ."
              />
              <PaycheckResultsView results={results} taxYear={inputs.taxYear} />
            </div>
          }
          seo={!settings.expertMode ? (
            <>
              <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h2 className="text-xl font-bold">How the paycheck estimate works</h2>
                <p>The calculator uses the selected year's federal standard deduction and marginal brackets, Social Security wage base and Medicare rates. It estimates annual liability for one wage earner and divides by your pay frequency.</p>
                <p>For actual payroll withholding, see the <a className="underline" href="https://www.irs.gov/publications/p15t">IRS Publication 15-T</a>. Federal parameters: <a className="underline" href="https://www.irs.gov/irb/2025-45_IRB">2026 IRS tables</a>, <a className="underline" href="https://www.irs.gov/irb/2026-48_irb">2027 IRS tables</a>, and <a className="underline" href="https://www.ssa.gov/oact/COLA/cbb.html">SSA wage bases</a>. State estimates below support different reviewed years.</p>
              </section>
              <StateDirectoryGrid />
            </>
          ) : (
            <StateDirectoryGrid />
          )}
        />
      </div>
    </main>
  );
}

export default function PaycheckPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <PaycheckPageContent />
    </Suspense>
  );
}
