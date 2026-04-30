'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function CreditScoreLoanClient() {
  const [loanAmount, setLoanAmount] = useState<number>(10000);
  const [loanTerm, setLoanTerm] = useState<number>(36); // Months
  const [creditScoreRange, setCreditScoreRange] = useState<string>('720-850');

  const calculateLoan = () => {
    let estimatedAPR = 0;
    let approvalOdds = '';
    let oddsColor = '';

    // Industry averages for personal loan APRs based on FICO scores
    switch (creditScoreRange) {
      case '720-850':
        estimatedAPR = 7.5;
        approvalOdds = 'Excellent - High chance of approval with best rates.';
        oddsColor = 'text-green-600';
        break;
      case '690-719':
        estimatedAPR = 13.5;
        approvalOdds = 'Good - Likely approved with competitive rates.';
        oddsColor = 'text-blue-600';
        break;
      case '630-689':
        estimatedAPR = 18.0;
        approvalOdds = 'Fair - May be approved, but expect higher rates.';
        oddsColor = 'text-yellow-600';
        break;
      case '300-629':
        estimatedAPR = 29.0;
        approvalOdds = 'Poor - Hard to get approved. Extremely high rates.';
        oddsColor = 'text-red-600';
        break;
      default:
        estimatedAPR = 15.0;
        break;
    }

    if (loanAmount <= 0) {
      return { estimatedAPR, monthlyPayment: 0, totalInterest: 0, approvalOdds, oddsColor };
    }

    const monthlyRate = estimatedAPR / 100 / 12;
    const monthlyPayment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm));
    const totalInterest = (monthlyPayment * loanTerm) - loanAmount;

    return {
      estimatedAPR,
      monthlyPayment,
      totalInterest,
      approvalOdds,
      oddsColor
    };
  };

  const results = calculateLoan();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Loan & Credit Details</h2>
          <div className="space-y-4 mb-8">
            
            <div className="flex flex-col">
              <label htmlFor="creditScoreRange" className="text-sm font-medium text-slate-700 mb-1">
                Estimated Credit Score
              </label>
              <select
                id="creditScoreRange"
                value={creditScoreRange}
                onChange={(e) => setCreditScoreRange(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value="720-850">Excellent (720 - 850)</option>
                <option value="690-719">Good (690 - 719)</option>
                <option value="630-689">Fair (630 - 689)</option>
                <option value="300-629">Poor (300 - 629)</option>
              </select>
            </div>

            <CalculatorInput
              id="loanAmount"
              label="Desired Loan Amount ($)"
              value={loanAmount}
              onChange={(val) => setLoanAmount(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="loanTerm"
              label="Loan Term (Months)"
              value={loanTerm}
              onChange={(val) => setLoanTerm(Number(val))}
              min={6}
              max={120}
              step={6}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated APR"
              value={`${results.estimatedAPR.toFixed(1)}%`}
              description={<span className={results.oddsColor}>{results.approvalOdds}</span>}
              highlight
            />
            
            <ResultCard
              title="Estimated Monthly Payment"
              value={`$${results.monthlyPayment.toFixed(2)}`}
              description="Fixed monthly payment amount."
            />
            <ResultCard
              title="Estimated Total Interest"
              value={`$${results.totalInterest.toFixed(2)}`}
              description="Total cost of borrowing."
            />

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Estimate</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you to compare later.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" className="flex-1 px-3 py-2 rounded border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors">Send</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
