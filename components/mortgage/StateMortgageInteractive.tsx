"use client";

import React, { useState, useMemo } from 'react';
import { StateMortgageInfo } from '@/lib/data/us-states-mortgage-2026';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import { ShieldCheck, Home } from 'lucide-react';

interface StateMortgageInteractiveProps {
  stateInfo: StateMortgageInfo;
}

export default function StateMortgageInteractive({ stateInfo }: StateMortgageInteractiveProps) {
  const [homePrice, setHomePrice] = useState<number>(stateInfo.medianHomePrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30);
  const [hoaMonthly, setHoaMonthly] = useState<number>(0);

  const calc = useMemo(() => {
    const price = Math.max(0, homePrice);
    const dpPercent = Math.min(100, Math.max(0, downPaymentPercent));
    const downPaymentAmount = price * (dpPercent / 100);
    const principal = Math.max(0, price - downPaymentAmount);

    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    let monthlyPI = 0;
    if (principal > 0) {
      if (monthlyRate === 0) {
        monthlyPI = principal / totalPayments;
      } else {
        const factor = Math.pow(1 + monthlyRate, totalPayments);
        monthlyPI = principal * ((monthlyRate * factor) / (factor - 1));
      }
    }

    const monthlyTax = (price * stateInfo.effectivePropertyTaxRate) / 12;
    const monthlyInsurance = stateInfo.avgHomeInsuranceYearly / 12;
    // Standard PMI estimate (~0.65% annually) when down payment is under 20%
    const monthlyPMI = dpPercent < 20 ? (principal * 0.0065) / 12 : 0;
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance + monthlyPMI + Math.max(0, hoaMonthly);
    const totalInterest = Math.max(0, monthlyPI * totalPayments - principal);

    return {
      downPaymentAmount,
      principal,
      monthlyPI,
      monthlyTax,
      monthlyInsurance,
      monthlyPMI,
      totalMonthly,
      totalInterest,
    };
  }, [homePrice, downPaymentPercent, interestRate, loanTerm, hoaMonthly, stateInfo]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Inputs */}
      <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">{stateInfo.name} Mortgage Inputs</h2>
          <span className="text-xs px-2.5 py-1 bg-blue-50 text-blue-700 font-bold rounded-lg">2026</span>
        </div>

        <CalculatorInput
          label="Home Price ($)"
          value={homePrice}
          onChange={(val) => setHomePrice(Number(val))}
          min={0}
          step={5000}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Down Payment (%)"
            value={downPaymentPercent}
            onChange={(val) => setDownPaymentPercent(Number(val))}
            min={0}
            max={95}
            step={1}
          />
          <CalculatorInput
            label="Interest Rate (%)"
            value={interestRate}
            onChange={(val) => setInterestRate(Number(val))}
            min={0}
            max={25}
            step={0.125}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Loan Term
            </label>
            <select
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={30}>30-Year Fixed</option>
              <option value={20}>20-Year Fixed</option>
              <option value={15}>15-Year Fixed</option>
              <option value={10}>10-Year Fixed</option>
            </select>
          </div>
          <CalculatorInput
            label="Monthly HOA ($)"
            value={hoaMonthly}
            onChange={(val) => setHoaMonthly(Number(val))}
            min={0}
            step={25}
          />
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-1.5">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>{stateInfo.name} Local Defaults Applied</span>
          </div>
          <p>
            <strong>Property Tax Rate:</strong> {(stateInfo.effectivePropertyTaxRate * 100).toFixed(2)}% avg. effective
          </p>
          <p>
            <strong>Avg. Hazard Insurance:</strong> ${stateInfo.avgHomeInsuranceYearly.toLocaleString()}/yr
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultCard
            label={`${stateInfo.abbr} Monthly PITI Payment`}
            value={`$${calc.totalMonthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            highlight
          />
          <ResultCard
            label="Loan Amount Financed"
            value={`$${calc.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
          />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Home className="w-5 h-5 text-blue-600" />
            <span>Monthly Payment Breakdown ({stateInfo.name})</span>
          </h3>

          <div className="divide-y divide-slate-100 text-sm">
            <div className="py-2.5 flex justify-between items-center text-slate-700">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Principal &amp; Interest ({loanTerm}-yr @ {interestRate}%)
              </span>
              <span className="font-bold text-slate-900">
                ${calc.monthlyPI.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center text-slate-700">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                {stateInfo.name} Property Taxes ({(stateInfo.effectivePropertyTaxRate * 100).toFixed(2)}%)
              </span>
              <span className="font-semibold text-slate-900">
                ${calc.monthlyTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="py-2.5 flex justify-between items-center text-slate-700">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Homeowners Insurance
              </span>
              <span className="font-semibold text-slate-900">
                ${calc.monthlyInsurance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            {calc.monthlyPMI > 0 && (
              <div className="py-2.5 flex justify-between items-center text-slate-700">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Private Mortgage Insurance (PMI)
                </span>
                <span className="font-semibold text-rose-600">
                  ${calc.monthlyPMI.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            {hoaMonthly > 0 && (
              <div className="py-2.5 flex justify-between items-center text-slate-700">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  HOA Dues
                </span>
                <span className="font-semibold text-slate-900">
                  ${hoaMonthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            )}

            <div className="pt-3 flex justify-between items-center font-black text-base text-blue-700 bg-blue-50/60 -mx-6 px-6 py-3 rounded-xl mt-2">
              <span>Total Estimated Monthly Payment</span>
              <span>${calc.totalMonthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap justify-between gap-4 text-xs text-slate-500 border-t border-slate-100">
            <span>Down Payment: <strong className="text-slate-800">${calc.downPaymentAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></span>
            <span>Total {loanTerm}-Year Interest: <strong className="text-slate-800">${calc.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
