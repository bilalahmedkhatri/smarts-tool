'use client';

import React from 'react';
import { useTaxCalculator } from '@/hooks/useTaxCalculator';
import TaxSidebar from './TaxSidebar';
import TaxResults from './TaxResults';
import TaxBreakdown from './TaxBreakdown';
import SectionHeader from '@/components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import taxContent from '@/lib/data/tax-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';

export default function TaxPage() {
  const { inputs, outputs, updateInput } = useTaxCalculator();

  const { settings } = useSettings();

  return (
    <main className="flex-1 bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            US Salary Tax Calculator (2025)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate your net income, federal tax, state tax, and FICA deductions.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={
            <TaxSidebar
              grossSalary={inputs.grossSalary}
              filingStatus={inputs.filingStatus}
              state={inputs.state}
              preTaxDeductions={inputs.preTaxDeductions}
              onGrossSalaryChange={(val) => updateInput('grossSalary', val)}
              onFilingStatusChange={(val) => updateInput('filingStatus', val)}
              onStateChange={(val) => updateInput('state', val)}
              onPreTaxDeductionsChange={(val) => updateInput('preTaxDeductions', val)}
            />
          }
          results={
            <div className="space-y-12">
              <SectionHeader
                title="US Salary & Take-Home Tax Calculator"
                subtitle="Calculate your 2025 net income, federal tax, state tax, and FICA deductions in seconds."
              />
              <TaxResults outputs={outputs} />
              <TaxBreakdown outputs={outputs} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={taxContent as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}
