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
      <div className=" pt-8">
        <div className="mb-8 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            US Salary Tax Calculator (2025–2027)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate annual US take-home pay for the selected tax year. All monetary amounts are USD; changing global currency does not convert them.</p>
          <p className="text-xs mt-2 text-slate-600">Official references: <a className="underline" href="https://www.irs.gov/irb/2025-45_IRB">IRS 2025/2026</a> · <a className="underline" href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts">IRS 2027</a> · <a className="underline" href="https://www.ssa.gov/oact/COLA/cbb.html">SSA wage caps</a>.</p>
        </div>

        <ResponsiveCalculatorLayout
          sidebar={
            <TaxSidebar
              taxYear={inputs.taxYear}
              onTaxYearChange={(val) => updateInput('taxYear', val)}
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
                subtitle={`Estimate ${inputs.taxYear} federal income tax and FICA with simplified state tax assumptions.`}
              />
              <p className="text-xs text-slate-600">Planning estimate, not employer withholding. State tax is a 5% illustrative allowance on federal taxable income for states with wage income tax; other adjustments and local taxes are excluded.</p>
              <TaxResults outputs={outputs} />
              <TaxBreakdown outputs={outputs} />
            </div>
          }
          seo={!settings.expertMode ? (
            <GenericSEO content={{ ...taxContent, seo: { ...taxContent.seo, metaTitle: "Income & Capital Gains Tax Calculators 2025–2027", metaDescription: "Estimate US take-home pay for selected tax years." }, educationalSections: taxContent.educationalSections.map(section => section._id === "SEC_01" ? { ...section, title: "Decoding Your Paycheck", content: "Select 2025, 2026 or 2027 to estimate federal income tax and FICA. State tax is an illustrative allowance; actual payroll withholding varies." } : section) } as SEOContent} />
          ) : undefined}
        />
      </div>
    </main>
  );
}
