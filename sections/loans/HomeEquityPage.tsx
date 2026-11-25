"use client";

import React, { useState, useMemo } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Percent, ShieldCheck, Layers, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function HomeEquityPage() {
  const { currencySymbol, settings } = useSettings();
  const [homeValue, setHomeValue] = useState<number>(450000);
  const [currentMortgage, setCurrentMortgage] = useState<number>(250000);
  const [loanAmount, setLoanAmount] = useState<number>(75000);
  const [interestRate, setInterestRate] = useState<number>(8.25);
  const [loanTermYears, setLoanTermYears] = useState<number>(15);

  const calc = useMemo(() => {
    const hv = Math.max(1, homeValue);
    const mortgage = Math.max(0, currentMortgage);
    const equity = Math.max(0, hv - mortgage);
    const currentLtv = (mortgage / hv) * 100;

    // Lenders typically cap Combined Loan-to-Value (CLTV) at 80% or 85%
    const maxAt80Cltv = Math.max(0, hv * 0.8 - mortgage);
    const maxAt85Cltv = Math.max(0, hv * 0.85 - mortgage);

    const reqLoan = Math.max(0, loanAmount);
    const combinedLtv = ((mortgage + reqLoan) / hv) * 100;

    const r = interestRate / 100 / 12;
    const n = Math.max(1, loanTermYears) * 12;

    let monthlyPayment = 0;
    if (reqLoan > 0) {
      if (r === 0) {
        monthlyPayment = reqLoan / n;
      } else {
        const factor = Math.pow(1 + r, n);
        monthlyPayment = reqLoan * ((r * factor) / (factor - 1));
      }
    }

    const totalCost = monthlyPayment * n;
    const totalInterest = Math.max(0, totalCost - reqLoan);

    // Generate annual milestone schedule
    const schedule: { year: number; principalPaid: number; interestPaid: number; balance: number }[] = [];
    let balance = reqLoan;
    for (let y = 1; y <= loanTermYears; y++) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      for (let m = 1; m <= 12; m++) {
        if (balance <= 0) break;
        const intPmt = balance * r;
        const prinPmt = Math.min(balance, monthlyPayment - intPmt);
        yrInterest += intPmt;
        yrPrincipal += prinPmt;
        balance -= prinPmt;
      }
      schedule.push({
        year: y,
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        balance: Math.max(0, balance),
      });
    }

    return {
      equity,
      currentLtv,
      maxAt80Cltv,
      maxAt85Cltv,
      combinedLtv,
      monthlyPayment,
      totalInterest,
      totalCost,
      isWithin85Cltv: combinedLtv <= 85,
      schedule,
    };
  }, [homeValue, currentMortgage, loanAmount, interestRate, loanTermYears]);

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className=" pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Home Equity Loan &amp; LTV Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Calculate your monthly home equity loan payment, total interest, and maximum borrowable equity based on 80%–85% CLTV limits.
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
          benchmarkRule="Calibrated to 2026 80%–85% CLTV Home Equity Lending Standards"
        />

        <ResponsiveCalculatorLayout
          sidebar={
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-lg font-black text-slate-900">Property &amp; Loan Details</h2>

              <CalculatorInput
                label="Estimated Home Value"
                value={homeValue}
                onChange={setHomeValue}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={5000}
              />

              <CalculatorInput
                label="Current Mortgage Balance"
                value={currentMortgage}
                onChange={setCurrentMortgage}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={5000}
              />

              <CalculatorInput
                label="Desired Equity Loan Amount"
                value={loanAmount}
                onChange={setLoanAmount}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={1000}
              />

              <CalculatorInput
                label="Interest Rate (%)"
                value={interestRate}
                onChange={setInterestRate}
                icon={<Percent className="w-4 h-4" />}
                suffix="%"
                min={0}
                max={30}
                step={0.125}
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Repayment Term
                </label>
                <select
                  value={loanTermYears}
                  onChange={(e) => setLoanTermYears(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={5}>5 Years (60 months)</option>
                  <option value={10}>10 Years (120 months)</option>
                  <option value={15}>15 Years (180 months)</option>
                  <option value={20}>20 Years (240 months)</option>
                  <option value={30}>30 Years (360 months)</option>
                </select>
              </div>
            </div>
          }
          results={
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ResultCard
                  label="Monthly Equity Payment"
                  value={`${currencySymbol}${calc.monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  highlight
                />
                <ResultCard
                  label="Total Available Equity"
                  value={`${currencySymbol}${calc.equity.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                />
                <ResultCard
                  label="Combined LTV (CLTV)"
                  value={`${calc.combinedLtv.toFixed(1)}%`}
                  trend={{
                    value: calc.isWithin85Cltv ? 'Within 85% Limit' : 'Above 85% Limit',
                    isPositive: calc.isWithin85Cltv,
                  }}
                />
              </div>

              {/* CLTV Qualification Status */}
              <div className={`p-5 rounded-2xl border flex items-start gap-3 text-sm ${calc.isWithin85Cltv
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}>
                {calc.isWithin85Cltv ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold">
                    {calc.isWithin85Cltv
                      ? `Qualifies Under Standard 85% CLTV Guidelines (${calc.combinedLtv.toFixed(1)}% CLTV)`
                      : `Exceeds Standard 85% CLTV Threshold (${calc.combinedLtv.toFixed(1)}% CLTV)`}
                  </p>
                  <p className="text-xs mt-1 leading-relaxed opacity-90">
                    Your current mortgage LTV is <strong>{calc.currentLtv.toFixed(1)}%</strong>. Most lenders allow borrowing up to <strong>{currencySymbol}{calc.maxAt80Cltv.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> at 80% CLTV or <strong>{currencySymbol}{calc.maxAt85Cltv.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong> at 85% CLTV.
                  </p>
                </div>
              </div>

              {/* Loan Summary & Payoff Breakdown */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-600" />
                  <span>Home Equity Loan Payoff Summary</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-500 font-semibold block">Principal Borrowed</span>
                    <span className="text-xl font-black text-slate-900">
                      {currencySymbol}{loanAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-500 font-semibold block">Total Interest Paid</span>
                    <span className="text-xl font-black text-rose-600">
                      {currencySymbol}{calc.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-500 font-semibold block">Total Repayment</span>
                    <span className="text-xl font-black text-blue-700">
                      {currencySymbol}{calc.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>

                {/* Yearly Payoff Schedule */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-3">Year</th>
                        <th className="p-3">Principal Paid</th>
                        <th className="p-3">Interest Paid</th>
                        <th className="p-3">Remaining Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium">
                      {calc.schedule.slice(0, 15).map((row) => (
                        <tr key={row.year} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-slate-900">Year {row.year}</td>
                          <td className="p-3 text-emerald-700">
                            {currencySymbol}{row.principalPaid.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </td>
                          <td className="p-3 text-rose-600">
                            {currencySymbol}{row.interestPaid.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </td>
                          <td className="p-3 font-bold text-slate-800">
                            {currencySymbol}{row.balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          }
          seo={!settings.expertMode ? (
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                How Home Equity Loans &amp; Combined LTV (CLTV) Work in 2026
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  A <strong>home equity loan</strong> (often called a second mortgage) lets you borrow a lump sum against your home&apos;s equity at a fixed interest rate and predictable monthly payment. Unlike a variable-rate HELOC, your payment never changes.
                </p>
                <p>
                  Lenders determine your borrowing limit using your <strong>Combined Loan-to-Value (CLTV)</strong> ratio:
                </p>
                <div className="bg-slate-900 text-blue-400 font-mono text-sm sm:text-base p-5 rounded-2xl text-center">
                  CLTV = (Current Mortgage Balance + New Equity Loan) &divide; Home Appraised Value
                </div>
                <p>
                  Most banks and credit unions cap CLTV at <strong>80% to 85%</strong>. Keeping your CLTV below 80% often unlocks lower interest rates and avoids high-risk equity pricing tiers.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Methodology &amp; Limitations:</strong> Calculations use standard fixed-rate monthly amortization. Closing costs (typically 2%–5% on home equity loans), appraisal fees, and local recording fees are not included in the monthly payment. Compare with a cash-out refi using our <Link href="/loans/refinance-calculator" className="text-blue-600 font-bold underline">Mortgage Refinance Calculator</Link>.
                </span>
              </div>
            </section>
          ) : undefined}
        />
      </div>
    </main>
  );
}
