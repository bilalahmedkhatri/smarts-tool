"use client";

import { usePaycheckCalculator } from '@/hooks/usePaycheckCalculator';
import { PaycheckSidebar } from './PaycheckSidebar';
import { PaycheckResultsView } from './PaycheckResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import taxContent from '@/lib/data/tax-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';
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
            Paycheck Take-Home Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your net salary and per-paycheck earnings after federal and FICA taxes.</p>
        </div>

        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="Elena Rostova"
          authorRole="Tax Strategy Analyst & CPA Associate"
          authorHref="/contributors/elena-rostova"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule="Updated for 2026 Federal Tax Brackets & FICA Limits"
        />

        <ResponsiveCalculatorLayout
          sidebar={<PaycheckSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Earnings Analysis"
                subtitle="Know your true income"
                description="Use this calculator to see exactly how much you'll take home each payday. Factor in your filing status and pay frequency for a precise budget-ready estimate."
              />
              <PaycheckResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <>
              <GenericSEO content={taxContent as SEOContent} />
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
