"use client";

import React, { useState, useMemo } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Percent, ShieldCheck, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export type LoanProgram = 'fha' | 'va' | 'usda';

interface GovernmentLoanCalculatorProps {
  program: LoanProgram;
  title: string;
  subtitle: string;
  seoContent?: React.ReactNode;
}

const DEFAULT_DOWN_PCT: Record<LoanProgram, number> = {
  fha: 3.5,
  va: 0,
  usda: 0,
};

const DEFAULT_RATE: Record<LoanProgram, number> = {
  fha: 6.15,
  va: 5.95,
  usda: 6.10,
};

function calcMonthlyPI(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = Math.max(1, years) * 12;
  if (r === 0) return principal / n;
  const factor = Math.pow(1 + r, n);
  return principal * ((r * factor) / (factor - 1));
}

export default function GovernmentLoanCalculator({
  program,
  seoContent,
}: GovernmentLoanCalculatorProps) {
  const { currencySymbol, settings } = useSettings();

  const [homePrice, setHomePrice] = useState<number>(375000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(DEFAULT_DOWN_PCT[program]);
  const [interestRate, setInterestRate] = useState<number>(DEFAULT_RATE[program]);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [propertyTaxYearly, setPropertyTaxYearly] = useState<number>(4200);
  const [insuranceYearly, setInsuranceYearly] = useState<number>(1500);
  const [hoaMonthly, setHoaMonthly] = useState<number>(0);
  const [extraMonthly, setExtraMonthly] = useState<number>(0);
  const [closingCostPct, setClosingCostPct] = useState<number>(3.0);

  // Program-specific controls
  const [financeUpfrontFee, setFinanceUpfrontFee] = useState<boolean>(true);
  const [vaUseType, setVaUseType] = useState<'first' | 'subsequent'>('first');
  const [vaDisabilityExempt, setVaDisabilityExempt] = useState<boolean>(false);

  const calc = useMemo(() => {
    const price = Math.max(0, homePrice);
    const dpPct = Math.min(95, Math.max(0, downPaymentPct));
    const downPaymentAmount = price * (dpPct / 100);
    const baseLoan = Math.max(0, price - downPaymentAmount);

    // Compute upfront fee rate and monthly MI rate per program (2026 official rules)
    let upfrontFeeRate = 0;
    let annualMiRate = 0;
    let miLabel = 'Mortgage Insurance';
    let miDurationNote = '';

    if (program === 'fha') {
      upfrontFeeRate = 0.0175; // 1.75% HUD UFMIP
      annualMiRate = dpPct >= 5 ? 0.0050 : 0.0055; // 0.55% standard annual MIP
      miLabel = 'FHA Monthly MIP (0.55%)';
      miDurationNote = dpPct >= 10
        ? 'MIP drops off after 11 years (10%+ down).'
        : 'MIP lasts for the full loan term (<10% down).';
    } else if (program === 'va') {
      if (vaDisabilityExempt) {
        upfrontFeeRate = 0;
      } else if (dpPct >= 10) {
        upfrontFeeRate = 0.0125;
      } else if (dpPct >= 5) {
        upfrontFeeRate = 0.015;
      } else {
        upfrontFeeRate = vaUseType === 'first' ? 0.0215 : 0.033;
      }
      annualMiRate = 0; // VA loans never have monthly PMI/MIP
      miLabel = 'Monthly PMI / MIP';
      miDurationNote = 'VA loans require $0 monthly mortgage insurance.';
    } else {
      // USDA
      upfrontFeeRate = 0.01; // 1.00% USDA Upfront Guarantee Fee
      annualMiRate = 0.0035; // 0.35% USDA Annual Fee
      miLabel = 'USDA Annual Fee (0.35%)';
      miDurationNote = 'USDA 0.35% annual fee applies for the life of the loan.';
    }

    const upfrontFeeAmount = baseLoan * upfrontFeeRate;
    const totalLoanAmount = financeUpfrontFee ? baseLoan + upfrontFeeAmount : baseLoan;
    const monthlyPI = calcMonthlyPI(totalLoanAmount, interestRate, loanTermYears);
    const monthlyMI = (baseLoan * annualMiRate) / 12;
    const monthlyTax = Math.max(0, propertyTaxYearly) / 12;
    const monthlyIns = Math.max(0, insuranceYearly) / 12;
    const monthlyHoa = Math.max(0, hoaMonthly);

    const totalMonthlyPayment = monthlyPI + monthlyMI + monthlyTax + monthlyIns + monthlyHoa;
    const estimatedClosingCosts = price * (Math.max(0, closingCostPct) / 100);
    const cashToClose = downPaymentAmount + estimatedClosingCosts + (financeUpfrontFee ? 0 : upfrontFeeAmount);

    // Extra payment payoff savings
    let monthsSaved = 0;
    let interestSaved = 0;
    if (extraMonthly > 0 && totalLoanAmount > 0) {
      const r = interestRate / 100 / 12;
      const baseMonths = loanTermYears * 12;
      const baseTotalInt = monthlyPI * baseMonths - totalLoanAmount;

      let bal = totalLoanAmount;
      let m = 0;
      let newTotalInt = 0;
      while (bal > 0 && m < baseMonths) {
        const intPmt = bal * r;
        const prinPmt = Math.min(bal, monthlyPI + extraMonthly - intPmt);
        if (prinPmt <= 0) break;
        newTotalInt += intPmt;
        bal -= prinPmt;
        m++;
      }
      monthsSaved = Math.max(0, baseMonths - m);
      interestSaved = Math.max(0, baseTotalInt - newTotalInt);
    }

    // 2026 HUD FHA Limit check (Standard floor $541,287, High-cost ceiling $1,249,125)
    const exceedsFhaFloor = baseLoan > 541287;
    const exceedsFhaCeiling = baseLoan > 1249125;

    // Side-by-side comparison across all 4 programs on same home price
    const buildComparison = (type: 'fha' | 'va' | 'usda' | 'conventional') => {
      const dp = type === 'fha' ? 3.5 : type === 'conventional' ? 5 : 0;
      const loan = price * (1 - dp / 100);
      const upfront =
        type === 'fha' ? loan * 0.0175 :
        type === 'va' ? (vaDisabilityExempt ? 0 : loan * 0.0215) :
        type === 'usda' ? loan * 0.01 : 0;
      const financedLoan = loan + upfront;
      const rate =
        type === 'va' ? Math.max(1, interestRate - 0.2) :
        type === 'conventional' ? interestRate + 0.35 : interestRate;
      const pi = calcMonthlyPI(financedLoan, rate, loanTermYears);
      const mi =
        type === 'fha' ? (loan * 0.0055) / 12 :
        type === 'usda' ? (loan * 0.0035) / 12 :
        type === 'conventional' ? (loan * 0.0065) / 12 : 0;
      return {
        dpPct: dp,
        dpAmt: price * (dp / 100),
        upfrontFee: upfront,
        monthlyMI: mi,
        totalMonthly: pi + mi + monthlyTax + monthlyIns + monthlyHoa,
      };
    };

    return {
      downPaymentAmount,
      baseLoan,
      upfrontFeeRate,
      upfrontFeeAmount,
      totalLoanAmount,
      monthlyPI,
      monthlyMI,
      miLabel,
      miDurationNote,
      monthlyTax,
      monthlyIns,
      monthlyHoa,
      totalMonthlyPayment,
      estimatedClosingCosts,
      cashToClose,
      monthsSaved,
      interestSaved,
      exceedsFhaFloor,
      exceedsFhaCeiling,
      comparison: {
        fha: buildComparison('fha'),
        va: buildComparison('va'),
        usda: buildComparison('usda'),
        conventional: buildComparison('conventional'),
      },
    };
  }, [
    homePrice,
    downPaymentPct,
    interestRate,
    loanTermYears,
    propertyTaxYearly,
    insuranceYearly,
    hoaMonthly,
    extraMonthly,
    closingCostPct,
    financeUpfrontFee,
    vaUseType,
    vaDisabilityExempt,
    program,
  ]);

  return (
    <ResponsiveCalculatorLayout
      sidebar={
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
          <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">
            {program.toUpperCase()} Loan Inputs
          </h2>

          <CalculatorInput
            label="Home Purchase Price"
            value={homePrice}
            onChange={setHomePrice}
            icon={<DollarSign className="w-4 h-4" />}
            min={0}
            step={5000}
          />

          <div className="grid grid-cols-2 gap-3">
            <CalculatorInput
              label="Down Payment (%)"
              value={downPaymentPct}
              onChange={setDownPaymentPct}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              min={program === 'fha' ? 3.5 : 0}
              max={95}
              step={0.5}
            />
            <CalculatorInput
              label="Interest Rate (%)"
              value={interestRate}
              onChange={setInterestRate}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={20}
              step={0.125}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Loan Term
              </label>
              <select
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={30}>30 Years</option>
                <option value={20}>20 Years</option>
                <option value={15}>15 Years</option>
              </select>
            </div>
            <CalculatorInput
              label="Closing Costs (%)"
              value={closingCostPct}
              onChange={setClosingCostPct}
              icon={<Percent className="w-4 h-4" />}
              suffix="%"
              min={0}
              max={10}
              step={0.25}
            />
          </div>

          {/* Program-specific options */}
          {program === 'va' && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  VA Entitlement Usage
                </label>
                <select
                  value={vaUseType}
                  onChange={(e) => setVaUseType(e.target.value as 'first' | 'subsequent')}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  <option value="first">First-Time VA Loan Use (2.15%)</option>
                  <option value="subsequent">Subsequent Use (3.30%)</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vaDisabilityExempt}
                  onChange={(e) => setVaDisabilityExempt(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                VA Disability Exempt ($0 Funding Fee)
              </label>
            </div>
          )}

          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer p-3 rounded-xl bg-blue-50/60 border border-blue-100">
            <input
              type="checkbox"
              checked={financeUpfrontFee}
              onChange={(e) => setFinanceUpfrontFee(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span>
              Roll {program === 'fha' ? '1.75% UFMIP' : program === 'va' ? 'VA Funding Fee' : '1.00% Guarantee Fee'} into loan
            </span>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <CalculatorInput
              label="Property Tax / yr"
              value={propertyTaxYearly}
              onChange={setPropertyTaxYearly}
              icon={<DollarSign className="w-4 h-4" />}
              min={0}
              step={100}
            />
            <CalculatorInput
              label="Home Insurance / yr"
              value={insuranceYearly}
              onChange={setInsuranceYearly}
              icon={<DollarSign className="w-4 h-4" />}
              min={0}
              step={100}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <CalculatorInput
              label="HOA / month"
              value={hoaMonthly}
              onChange={setHoaMonthly}
              icon={<DollarSign className="w-4 h-4" />}
              min={0}
              step={25}
            />
            <CalculatorInput
              label="Extra Payment / mo"
              value={extraMonthly}
              onChange={setExtraMonthly}
              icon={<DollarSign className="w-4 h-4" />}
              min={0}
              step={50}
            />
          </div>
        </div>
      }
      results={
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <ResultCard
              label={`Total ${program.toUpperCase()} Monthly Payment`}
              value={`${currencySymbol}${calc.totalMonthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              highlight
            />
            <ResultCard
              label="Estimated Cash to Close"
              value={`${currencySymbol}${Math.round(calc.cashToClose).toLocaleString()}`}
            />
            <ResultCard
              label={program === 'fha' ? 'Upfront MIP (1.75%)' : program === 'va' ? 'VA Funding Fee' : 'Upfront Fee (1.00%)'}
              value={`${currencySymbol}${Math.round(calc.upfrontFeeAmount).toLocaleString()}`}
            />
          </div>

          {/* 2026 HUD FHA Limit Alert */}
          {program === 'fha' && calc.exceedsFhaFloor && (
            <div className={`p-4 rounded-2xl border flex items-start gap-3 text-xs ${
              calc.exceedsFhaCeiling
                ? 'bg-rose-50 border-rose-200 text-rose-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}>
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {calc.exceedsFhaCeiling
                  ? `Base loan (${currencySymbol}${Math.round(calc.baseLoan).toLocaleString()}) exceeds the 2026 HUD High-Cost FHA Ceiling ($1,249,125 for 1-unit). Consider a jumbo conventional or VA loan.`
                  : `Base loan (${currencySymbol}${Math.round(calc.baseLoan).toLocaleString()}) exceeds the 2026 standard FHA floor ($541,287), so it is only eligible in HUD-designated high-cost counties (up to $1,249,125).`}
              </span>
            </div>
          )}

          {/* Monthly Payment Breakdown */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-black text-slate-900">
              Monthly PITI &amp; Mortgage Insurance Breakdown
            </h3>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="py-2.5 flex justify-between text-slate-700">
                <span>Principal &amp; Interest (Total Loan: {currencySymbol}{Math.round(calc.totalLoanAmount).toLocaleString()})</span>
                <span className="font-bold text-slate-900">
                  {currencySymbol}{calc.monthlyPI.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="py-2.5 flex justify-between text-slate-700">
                <span>{calc.miLabel}</span>
                <span className={`font-semibold ${calc.monthlyMI === 0 ? 'text-emerald-600 font-bold' : 'text-rose-600'}`}>
                  {currencySymbol}{calc.monthlyMI.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="py-2.5 flex justify-between text-slate-700">
                <span>Property Taxes</span>
                <span className="font-semibold text-slate-900">
                  {currencySymbol}{calc.monthlyTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="py-2.5 flex justify-between text-slate-700">
                <span>Homeowners Insurance</span>
                <span className="font-semibold text-slate-900">
                  {currencySymbol}{calc.monthlyIns.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              {calc.monthlyHoa > 0 && (
                <div className="py-2.5 flex justify-between text-slate-700">
                  <span>HOA Fees</span>
                  <span className="font-semibold text-slate-900">
                    {currencySymbol}{calc.monthlyHoa.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {calc.miDurationNote} Estimated closing costs ({closingCostPct}%): <strong>{currencySymbol}{Math.round(calc.estimatedClosingCosts).toLocaleString()}</strong>.
              </span>
            </div>

            {calc.monthsSaved > 0 && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
                <strong>Extra Payment Impact:</strong> Adding {currencySymbol}{extraMonthly}/mo pays off your loan{' '}
                <strong>{Math.floor(calc.monthsSaved / 12)} yrs {calc.monthsSaved % 12} mos earlier</strong> and saves{' '}
                <strong>{currencySymbol}{Math.round(calc.interestSaved).toLocaleString()}</strong> in interest!
              </div>
            )}
          </div>

          {/* Side-by-Side Comparison: FHA vs VA vs USDA vs Conventional */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Side-by-Side Comparison: FHA vs. VA vs. USDA vs. Conventional
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Comparing minimum down payment options on a {currencySymbol}{homePrice.toLocaleString()} home purchase.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Loan Program</th>
                    <th className="p-3">Min Down</th>
                    <th className="p-3">Upfront Fee</th>
                    <th className="p-3">Monthly MI/PMI</th>
                    <th className="p-3">Est. Monthly PITI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  {(
                    [
                      { key: 'fha', name: 'FHA Loan', href: '/loans/fha-loan-calculator', data: calc.comparison.fha },
                      { key: 'va', name: 'VA Loan', href: '/loans/va-loan-calculator', data: calc.comparison.va },
                      { key: 'usda', name: 'USDA Loan', href: '/loans/usda-loan-calculator', data: calc.comparison.usda },
                      { key: 'conventional', name: 'Conventional', href: '/loans/mortgage-calculator', data: calc.comparison.conventional },
                    ] as const
                  ).map((row) => {
                    const isCurrent = row.key === program;
                    return (
                      <tr key={row.key} className={isCurrent ? 'bg-blue-50/70 font-bold' : 'hover:bg-slate-50'}>
                        <td className="p-3">
                          <Link href={row.href} className="text-blue-700 hover:underline flex items-center gap-1">
                            {row.name}
                            {isCurrent && <span className="text-[10px] px-1.5 py-0.5 bg-blue-600 text-white rounded">Active</span>}
                          </Link>
                        </td>
                        <td className="p-3">{row.data.dpPct}% ({currencySymbol}{Math.round(row.data.dpAmt).toLocaleString()})</td>
                        <td className="p-3">{currencySymbol}{Math.round(row.data.upfrontFee).toLocaleString()}</td>
                        <td className="p-3">{currencySymbol}{Math.round(row.data.monthlyMI).toLocaleString()}/mo</td>
                        <td className="p-3 font-black text-slate-900">
                          {currencySymbol}{row.data.totalMonthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      }
      seo={!settings.expertMode ? seoContent : undefined}
    />
  );
}
