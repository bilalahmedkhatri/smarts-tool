"use client";

import React, { useState, useMemo } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import { useSettings } from '@/context/SettingsContext';
import { DollarSign, Percent, ShieldCheck, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface CreditTier {
  id: string;
  label: string;
  rate: number;
  program: string;
  minDownPct: number;
}

const CREDIT_TIERS: CreditTier[] = [
  { id: '760', label: '760+ (Excellent)', rate: 6.25, program: 'Conventional Prime', minDownPct: 3 },
  { id: '720', label: '720–759 (Very Good)', rate: 6.50, program: 'Conventional', minDownPct: 3 },
  { id: '680', label: '680–719 (Good)', rate: 6.85, program: 'Conventional', minDownPct: 5 },
  { id: '640', label: '640–679 (Fair)', rate: 7.35, program: 'Conventional / FHA', minDownPct: 3.5 },
  { id: '620', label: '620–639 (Minimum Conv.)', rate: 7.85, program: 'Conventional / FHA', minDownPct: 3.5 },
  { id: '580', label: '580–619 (FHA Eligible)', rate: 7.10, program: 'FHA Insured', minDownPct: 3.5 },
];

export default function HomeLoanApprovalPage() {
  const { currencySymbol, settings } = useSettings();
  const [annualIncome, setAnnualIncome] = useState<number>(95000);
  const [monthlyDebts, setMonthlyDebts] = useState<number>(450);
  const [downPayment, setDownPayment] = useState<number>(60000);
  const [creditTierId, setCreditTierId] = useState<string>('720');
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [escrowPercent, setEscrowPercent] = useState<number>(1.5); // combined tax + ins % annually

  const selectedTier = useMemo(
    () => CREDIT_TIERS.find((t) => t.id === creditTierId) || CREDIT_TIERS[1],
    [creditTierId]
  );

  const calc = useMemo(() => {
    const grossMonthly = Math.max(0, annualIncome) / 12;
    const debts = Math.max(0, monthlyDebts);
    const dp = Math.max(0, downPayment);

    // 28/36 Conservative vs 43% Max Back-End DTI
    const maxHousingFront28 = grossMonthly * 0.28;
    const maxHousingBack36 = Math.max(0, grossMonthly * 0.36 - debts);
    const conservativeMonthlyBudget = Math.min(maxHousingFront28, maxHousingBack36);
    const maxMonthlyBudget43 = Math.max(0, grossMonthly * 0.43 - debts);

    // Solve for Home Price given total monthly budget M, down payment dp, rate r, and annual escrow e%
    const solveMaxHomePrice = (monthlyBudget: number, ratePct: number) => {
      if (monthlyBudget <= 0) return dp;
      const r = ratePct / 100 / 12;
      const n = loanTermYears * 12;
      const piPerDollar = r === 0 ? 1 / n : (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const escrowPerDollar = (escrowPercent / 100) / 12;

      // M = (HomePrice - dp) * piPerDollar + HomePrice * escrowPerDollar
      // M + dp * piPerDollar = HomePrice * (piPerDollar + escrowPerDollar)
      const denom = piPerDollar + escrowPerDollar;
      if (denom <= 0) return dp;
      const maxPrice = (monthlyBudget + dp * piPerDollar) / denom;
      return Math.max(dp, maxPrice);
    };

    const conservativeHomePrice = solveMaxHomePrice(conservativeMonthlyBudget, selectedTier.rate);
    const maxApprovedHomePrice = solveMaxHomePrice(maxMonthlyBudget43, selectedTier.rate);
    const maxLoanAmount = Math.max(0, maxApprovedHomePrice - dp);
    const currentDti = grossMonthly > 0 ? (debts / grossMonthly) * 100 : 0;

    // Credit score comparison across all tiers for a benchmark $350,000 loan
    const benchmarkLoan = Math.max(100000, maxLoanAmount || 350000);
    const tierComparison = CREDIT_TIERS.map((tier) => {
      const r = tier.rate / 100 / 12;
      const n = loanTermYears * 12;
      const pi = benchmarkLoan * ((r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
      const totalInt = pi * n - benchmarkLoan;
      return {
        ...tier,
        monthlyPI: pi,
        totalInterest: totalInt,
      };
    });

    const isStrongApproval = currentDti <= 20 && annualIncome > 0 && dp >= maxApprovedHomePrice * 0.035;

    return {
      grossMonthly,
      conservativeMonthlyBudget,
      maxMonthlyBudget43,
      conservativeHomePrice,
      maxApprovedHomePrice,
      maxLoanAmount,
      currentDti,
      benchmarkLoan,
      tierComparison,
      isStrongApproval,
    };
  }, [annualIncome, monthlyDebts, downPayment, selectedTier, loanTermYears, escrowPercent]);

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className=" pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Home Loan Approval &amp; Credit Score Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Estimate your maximum pre-approved home price, Debt-to-Income (DTI) limit, and interest rate tier based on your credit score.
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
          benchmarkRule="Aligned with 2026 Fannie Mae (28/36) & FHA (43% DTI) Underwriting"
        />

        <ResponsiveCalculatorLayout
          sidebar={
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-lg font-black text-slate-900">Borrower Profile</h2>

              <CalculatorInput
                label="Gross Annual Income"
                value={annualIncome}
                onChange={setAnnualIncome}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={2500}
              />

              <CalculatorInput
                label="Monthly Debt Payments"
                value={monthlyDebts}
                onChange={setMonthlyDebts}
                icon={<DollarSign className="w-4 h-4" />}
                helpText="Car loans, student loans, credit card minimums"
                min={0}
                step={50}
              />

              <CalculatorInput
                label="Available Down Payment"
                value={downPayment}
                onChange={setDownPayment}
                icon={<DollarSign className="w-4 h-4" />}
                min={0}
                step={2500}
              />

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Credit Score Tier
                </label>
                <select
                  value={creditTierId}
                  onChange={(e) => setCreditTierId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {CREDIT_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label} — Est. {tier.rate}% APR
                    </option>
                  ))}
                </select>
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
                    <option value={15}>15 Years</option>
                  </select>
                </div>

                <CalculatorInput
                  label="Tax &amp; Ins. (%/yr)"
                  value={escrowPercent}
                  onChange={setEscrowPercent}
                  icon={<Percent className="w-4 h-4" />}
                  suffix="%"
                  min={0}
                  max={5}
                  step={0.1}
                />
              </div>
            </div>
          }
          results={
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ResultCard
                  label="Max Approved Home Price"
                  value={`${currencySymbol}${Math.round(calc.maxApprovedHomePrice).toLocaleString()}`}
                  highlight
                />
                <ResultCard
                  label="Comfortable Budget (28/36)"
                  value={`${currencySymbol}${Math.round(calc.conservativeHomePrice).toLocaleString()}`}
                />
                <ResultCard
                  label="Est. Interest Rate"
                  value={`${selectedTier.rate.toFixed(2)}%`}
                />
              </div>

              {/* Pre-Approval Readiness Banner */}
              <div className={`p-5 rounded-2xl border flex items-start gap-3 text-sm ${calc.isStrongApproval
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}>
                {calc.isStrongApproval ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-bold">
                    {calc.isStrongApproval
                      ? `Strong Pre-Approval Profile (${selectedTier.program})`
                      : `Tighter Underwriting Margin (${selectedTier.program})`}
                  </p>
                  <p className="text-xs mt-1 leading-relaxed opacity-90">
                    Your non-housing Debt-to-Income ratio is <strong>{calc.currentDti.toFixed(1)}%</strong>. Under conservative 28/36 rules, aim for a total monthly PITI payment under <strong>{currencySymbol}{Math.round(calc.conservativeMonthlyBudget).toLocaleString()}/mo</strong>. Maximum lender approval (43% back-end DTI) stretches up to <strong>{currencySymbol}{Math.round(calc.maxMonthlyBudget43).toLocaleString()}/mo</strong>.
                  </p>
                </div>
              </div>

              {/* Credit Score Impact Comparison Table */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-black text-slate-900">
                    How Your Credit Score Changes Payment &amp; Interest (on {currencySymbol}{Math.round(calc.benchmarkLoan).toLocaleString()} Loan)
                  </h3>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-3">Credit Score Tier</th>
                        <th className="p-3">Est. APR</th>
                        <th className="p-3">Monthly P&amp;I</th>
                        <th className="p-3">Total {loanTermYears}-Yr Interest</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium">
                      {calc.tierComparison.map((row) => {
                        const isSelected = row.id === creditTierId;
                        return (
                          <tr key={row.id} className={isSelected ? 'bg-blue-50/70 font-bold' : 'hover:bg-slate-50'}>
                            <td className="p-3 text-slate-900">
                              {row.label} {isSelected && <span className="ml-1 text-[10px] px-1.5 py-0.5 bg-blue-600 text-white rounded">You</span>}
                            </td>
                            <td className="p-3 text-blue-700 font-bold">{row.rate.toFixed(2)}%</td>
                            <td className="p-3 text-slate-900">
                              {currencySymbol}{row.monthlyPI.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="p-3 text-rose-600">
                              {currencySymbol}{Math.round(row.totalInterest).toLocaleString()}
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
          seo={!settings.expertMode ? (
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                How Lenders Calculate Home Loan Pre-Approval in 2026
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Mortgage underwriters evaluate three primary pillars before issuing a home loan pre-approval letter: your <strong>Debt-to-Income (DTI) ratio</strong>, your <strong>FICO credit score</strong>, and your <strong>down payment reserves</strong>.
                </p>
                <p>
                  Under the classic <strong>28/36 rule</strong>, your total monthly housing expense (Principal, Interest, Taxes, Insurance) should stay at or below 28% of gross monthly income, while total combined debts stay at or below 36%. Most conventional and FHA programs allow back-end DTI ratios up to 43%–45% for strong borrowers.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Disclaimer:</strong> Pre-approval estimates are for educational planning and do not represent a formal loan commitment. Final rates depend on lender underwriting, property appraisal, and credit verification. Also check our <Link href="/loans/debt-to-income-calculator" className="text-blue-600 font-bold underline">Debt-to-Income (DTI) Calculator</Link> and <Link href="/loans/mortgage-calculator" className="text-blue-600 font-bold underline">Mortgage Payment Calculator</Link>.
                </span>
              </div>
            </section>
          ) : undefined}
        />
      </div>
    </main>
  );
}
