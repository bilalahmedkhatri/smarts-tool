'use client';

import dynamic from 'next/dynamic';
import { useMortgageCalculator } from '@/hooks/useMortgageCalculator';
import CalculatorSidebar from '@/sections/mortgage/CalculatorSidebar';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import mortgageContent from '@/lib/data/mortgage-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import MortgageGuideContent from '@/components/mortgage/MortgageGuideContent';
import MortgageStateDirectoryGrid from '@/components/mortgage/MortgageStateDirectoryGrid';

const MainResults = dynamic(() => import('@/sections/mortgage/MainResults'), {
  ssr: false,
  loading: () => <div className="h-96 animate-pulse bg-slate-100 rounded-2xl" />
});

const AmortizationDetails = dynamic(() => import('@/sections/mortgage/AmortizationDetails'), {
  ssr: false
});


export default function MortgagePage() {
  const {
    homePrice,
    downPaymentPercent,
    downPaymentAmount,
    loanTerm,
    interestRate,
    propertyTaxYearly,
    homeInsuranceYearly,
    hoaFeesMonthly,
    errors,
    outputs,
    schedule,
    setInterestRate,
    setLoanTerm,
    setPropertyTaxYearly,
    setHomeInsuranceYearly,
    setHoaFeesMonthly,
    handleHomePriceChange,
    handleDownPaymentAmountChange,
    handleDownPaymentPercentChange,
    resetInputs
  } = useMortgageCalculator();

  const { settings } = useSettings();

  return (
    <main className="flex-1 bg-slate-50/50 pb-20">
      <div className=" pt-8">
        <div className="mb-6 px-4 sm:px-0">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Professional Mortgage Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your monthly payments and see your full amortization schedule.</p>
        </div>

        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="Ashaaz Ahmed"
          authorRole="Financial Advisor & Content Strategist"
          authorHref="/contributors/ashaaz-ahmed"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule="Updated for 2026 FHFA Conforming Limits & Lending Rules"
        />

        <ResponsiveCalculatorLayout
          sidebar={
            <CalculatorSidebar
              homePrice={homePrice}
              downPaymentAmount={downPaymentAmount}
              downPaymentPercent={downPaymentPercent}
              interestRate={interestRate}
              loanTerm={loanTerm}
              propertyTaxYearly={propertyTaxYearly}
              homeInsuranceYearly={homeInsuranceYearly}
              hoaFeesMonthly={hoaFeesMonthly}
              errors={errors}
              onHomePriceChange={handleHomePriceChange}
              onDownPaymentAmountChange={handleDownPaymentAmountChange}
              onDownPaymentPercentChange={handleDownPaymentPercentChange}
              onInterestRateChange={setInterestRate}
              onLoanTermChange={setLoanTerm}
              onPropertyTaxChange={setPropertyTaxYearly}
              onHomeInsuranceChange={setHomeInsuranceYearly}
              onHoaFeesChange={setHoaFeesMonthly}
              onReset={resetInputs}
            />
          }
          results={
            <>
              <MainResults outputs={outputs} loanTerm={loanTerm} />
              <AmortizationDetails schedule={schedule} outputs={outputs} loanTerm={loanTerm} />
            </>
          }
          seo={!settings.expertMode ? (
            <>
              <GenericSEO content={mortgageContent as SEOContent} />
              <MortgageGuideContent />
              <MortgageStateDirectoryGrid />
            </>
          ) : (
            <MortgageStateDirectoryGrid />
          )}
        />
      </div>
    </main>
  );
}
