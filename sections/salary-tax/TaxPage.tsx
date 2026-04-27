'use client';

import React from 'react';
import { useTaxCalculator } from '@/hooks/useTaxCalculator';
import TaxSidebar from './TaxSidebar';
import TaxResults from './TaxResults';
import TaxBreakdown from './TaxBreakdown';
import TaxSEO from './TaxSEO';
import SectionHeader from '@/components/common/SectionHeader';

export default function TaxPage() {
  const { inputs, outputs, updateInput } = useTaxCalculator();

  return (
    <main className="flex-1 bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            US Salary Tax Calculator (2025)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate your net income, federal tax, state tax, and FICA deductions.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Sidebar - Inputs */}
          <div className="lg:col-span-4 order-1">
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
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 order-2 space-y-12">
            {/* Header Section */}
            <SectionHeader
              title="US Salary & Take-Home Tax Calculator"
              subtitle="Calculate your 2025 net income, federal tax, state tax, and FICA deductions in seconds."
            />

            {/* Primary Results Section */}
            <TaxResults outputs={outputs} />

            {/* Detailed Breakdown Section */}
            <TaxBreakdown outputs={outputs} />
          </div>
        </div>

        {/* SEO/Educational Content Section */}
        <div className="mt-16 pt-16 border-t border-slate-200">
          <TaxSEO />
        </div>
      </div>
    </main>

  );
}
