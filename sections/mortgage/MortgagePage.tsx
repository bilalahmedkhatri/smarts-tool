'use client';

import dynamic from 'next/dynamic';
import { useMortgageCalculator } from '@/hooks/useMortgageCalculator';
import CalculatorSidebar from '@/sections/mortgage/CalculatorSidebar';
import MortgageSEO from '@/sections/mortgage/MortgageSEO';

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

  return (
    <main className="flex-1 bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Professional Mortgage Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your monthly payments and see your full amortization schedule.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Sidebar - Col 4 */}
          <div className="lg:col-span-4 order-1">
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
          </div>

          {/* Results - Col 8 */}
          <section className="lg:col-span-8 order-2 flex flex-col gap-8">
            <MainResults outputs={outputs} loanTerm={loanTerm} />
            <AmortizationDetails schedule={schedule} outputs={outputs} loanTerm={loanTerm} />
          </section>

        </div>

        {/* SEO Section inside the same max-width container but full width of the grid */}
        <MortgageSEO />
      </div>
    </main>

  );
}
