"use client";

import React, { useState, useMemo } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Percent, ShieldCheck, Hammer, CheckCircle2, Info } from 'lucide-react';
import Link from 'next/link';

type FinancingType = 'personal' | 'home-equity' | 'fha-203k';

function calcMonthlyPayment(principal: number, annualRatePct: number, years: number): number {
  if (principal <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = Math.max(1, years) * 12;
  if (r === 0) return principal / n;
  const factor = Math.pow(1 + r, n);
  return principal * ((r * factor) / (factor - 1));
}

export default function HomeImprovementPage() {
  const { currencySymbol, settings } = useSettings();
  const [projectCost, setProjectCost] = useState<number>(45000);
  const [financingType, setFinancingType] = useState<FinancingType>('home-equity');
  const [interestRate, setInterestRate] = useState<number>(8.25);
  const [loanTermYears, setLoanTermYears] = useState<number>(10);

  const handleTypeChange = (type: FinancingType) => {
    setFinancingType(type);
    if (type === 'personal') {
      setInterestRate(11.5);
      setLoanTermYears(5);
    } else if (type === 'home-equity') {
      setInterestRate(8.25);
      setLoanTermYears(10);
    } else {
      setInterestRate(6.25);
      setLoanTermYears(30);
    }
  };

  const calc = useMemo(() => {
    const cost = Math.max(0, projectCost);
    const isFha203k = financingType === 'fha-203k';
    const isLimited203k = cost <= 75000;

    // FHA 203(k) requires 1.75% UFMIP + 0.55% annual MIP on the financed renovation portion
    const upfrontFee = isFha203k ? cost * 0.0175 : 0;
    const totalPrincipal = cost + upfrontFee;
    const monthlyPI = calcMonthlyPayment(totalPrincipal, interestRate, loanTermYears);
    const monthlyMIP = isFha203k ? (cost * 0.0055) / 12 : 0;
    const monthlyTotal = monthlyPI + monthlyMIP;

    const totalMonths = Math.max(1, loanTermYears) * 12;
    const totalPaid = monthlyTotal * totalMonths;
    const totalInterestAndFees = Math.max(0, totalPaid - cost);

    // 3-Way Comparison on same projectCost
    const personalPI = calcMonthlyPayment(cost, 11.5, 5);
    const equityPI = calcMonthlyPayment(cost, 8.25, 10);
    const fhaPrincipal = cost * 1.0175;
    const fhaPI = calcMonthlyPayment(fhaPrincipal, 6.25, 30) + (cost * 0.0055) / 12;

    return {
      upfrontFee,
      totalPrincipal,
      monthlyTotal,
      totalPaid,
      totalInterestAndFees,
      isLimited203k,
      comparison: [
        {
          id: 'personal' as FinancingType,
          name: 'Unsecured Personal Loan',
          term: '5 Years',
          rate: '11.50%',
          monthly: personalPI,
          totalInterest: Math.max(0, personalPI * 60 - cost),
          collateral: 'None (No Home Equity Needed)',
        },
        {
          id: 'home-equity' as FinancingType,
          name: 'Home Equity Loan',
          term: '10 Years',
          rate: '8.25%',
          monthly: equityPI,
          totalInterest: Math.max(0, equityPI * 120 - cost),
          collateral: 'Home Equity (80%–85% CLTV)',
        },
        {
          id: 'fha-203k' as FinancingType,
          name: 'FHA 203(k) Renovation',
          term: '30 Years',
          rate: '6.25% + MIP',
          monthly: fhaPI,
          totalInterest: Math.max(0, fhaPI * 360 - cost),
          collateral: 'Primary Mortgage (3.5% Down)',
        },
      ],
    };
  }, [projectCost, financingType, interestRate, loanTermYears]);

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Home Improvement &amp; Renovation Loan Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Estimate monthly payments for remodeling, construction, and repairs—comparing Personal Loans, Home Equity Loans, and FHA 203(k) financing.
          </p>
        </div>

        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="Ashaaz Ahmed"
          authorRole="Financial Advisor & Content Strategist"
          authorHref="/contributors/ashaaz-ahmed"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule="Updated for 2026 HUD FHA 203(k) ($75k Limited Cap) & Home Equity Standards"
        />

        <ResponsiveCalculatorLayout
          sidebar={
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-lg font-black text-slate-900">Renovation &amp; Loan Inputs</h2>

              <CalculatorInput
                label="Renovation / Construction Cost"
                value={projectCost}
                onChange={setProjectCost}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={1000}
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Financing Option
                </label>
                <div className="space-y-2">
                  {(
                    [
                      { id: 'home-equity', label: 'Home Equity Loan (Fixed)' },
                      { id: 'personal', label: 'Personal Improvement Loan' },
                      { id: 'fha-203k', label: 'FHA 203(k) Renovation Loan' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleTypeChange(opt.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        financingType === opt.id
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <CalculatorInput
                  label="Interest Rate (%)"
                  value={interestRate}
                  onChange={setInterestRate}
                  icon={<Percent className="w-4 h-4" />}
                  suffix="%"
                  min={0}
                  max={35}
                  step={0.125}
                />

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Term (Years)
                  </label>
                  <select
                    value={loanTermYears}
                    onChange={(e) => setLoanTermYears(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={3}>3 Years</option>
                    <option value={5}>5 Years</option>
                    <option value={7}>7 Years</option>
                    <option value={10}>10 Years</option>
                    <option value={15}>15 Years</option>
                    <option value={20}>20 Years</option>
                    <option value={30}>30 Years</option>
                  </select>
                </div>
              </div>
            </div>
          }
          results={
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ResultCard
                  label="Estimated Monthly Payment"
                  value={`${currencySymbol}${calc.monthlyTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  highlight
                />
                <ResultCard
                  label="Total Interest &amp; Fees"
                  value={`${currencySymbol}${Math.round(calc.totalInterestAndFees).toLocaleString()}`}
                />
                <ResultCard
                  label="Total Repayment Cost"
                  value={`${currencySymbol}${Math.round(calc.totalPaid).toLocaleString()}`}
                />
              </div>

              {/* FHA 203(k) Eligibility Guidance */}
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong>FHA 203(k) Project Classification ({currencySymbol}{projectCost.toLocaleString()}):</strong>{' '}
                  {calc.isLimited203k
                    ? 'Qualifies for HUD Limited 203(k) (up to $75,000 cap for non-structural remodeling; no HUD consultant required).'
                    : 'Exceeds $75,000 Limited 203(k) cap—requires Standard FHA 203(k) with a HUD-approved consultant and draw inspections.'}
                </div>
              </div>

              {/* 3-Way Comparison Table */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
                <div className="flex items-center gap-2">
                  <Hammer className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-black text-slate-900">
                    3-Way Renovation Financing Comparison ({currencySymbol}{projectCost.toLocaleString()} Budget)
                  </h3>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-3">Financing Type</th>
                        <th className="p-3">Typical Term &amp; Rate</th>
                        <th className="p-3">Monthly Payment</th>
                        <th className="p-3">Total Interest / MIP</th>
                        <th className="p-3">Collateral</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium">
                      {calc.comparison.map((row) => {
                        const isSelected = row.id === financingType;
                        return (
                          <tr key={row.id} className={isSelected ? 'bg-blue-50/70 font-bold' : 'hover:bg-slate-50'}>
                            <td className="p-3 text-slate-900">{row.name}</td>
                            <td className="p-3 text-slate-600">{row.term} @ {row.rate}</td>
                            <td className="p-3 font-black text-blue-700">
                              {currencySymbol}{row.monthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="p-3 text-rose-600">
                              {currencySymbol}{Math.round(row.totalInterest).toLocaleString()}
                            </td>
                            <td className="p-3 text-xs text-slate-500">{row.collateral}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Choosing the Right Home Improvement or Construction Loan in 2026
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Whether you are remodeling a kitchen, adding a bedroom, or financing a fixer-upper, picking the right loan structure can save thousands in interest:
                </p>
                <ul>
                  <li><strong>Home Equity Loan:</strong> Best if you already have 20%+ home equity and want a fixed rate lower than personal loans.</li>
                  <li><strong>Unsecured Personal Loan:</strong> Ideal for smaller projects ($5,000–$50,000) with fast funding and no home lien.</li>
                  <li><strong>FHA 203(k) Renovation Loan:</strong> Lets buyers roll repair costs directly into a single 3.5%-down purchase mortgage.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Explore Related Tools:</strong> Check your available borrowing equity with our <Link href="/loans/home-equity-loan-calculator" className="text-blue-600 font-bold underline">Home Equity Loan Calculator</Link> or model an unsecured option with our <Link href="/loans/personal-loan-calculator" className="text-blue-600 font-bold underline">Personal Loan Calculator</Link>.
                </span>
              </div>
            </section>
          ) : undefined}
        />
      </div>
    </main>
  );
}
