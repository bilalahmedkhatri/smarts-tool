'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function PersonalLoanClient() {
  const [loanAmount, setLoanAmount] = useState<number>(10000);
  const [interestRate, setInterestRate] = useState<number>(12.5);
  const [loanTerm, setLoanTerm] = useState<number>(36); // Months

  const calculateLoan = () => {
    if (loanAmount <= 0) {
      return {
        monthlyPayment: 0,
        totalInterest: 0,
        totalPaid: 0
      };
    }

    const monthlyRate = interestRate / 100 / 12;
    let monthlyPayment = 0;
    let totalInterest = 0;

    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / loanTerm;
      totalInterest = 0;
    } else {
      monthlyPayment = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm));
      totalInterest = (monthlyPayment * loanTerm) - loanAmount;
    }

    const totalPaid = loanAmount + totalInterest;

    return {
      monthlyPayment,
      totalInterest,
      totalPaid
    };
  };

  const results = calculateLoan();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Loan Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="loanAmount"
              label="Loan Amount ($)"
              value={loanAmount}
              onChange={(val) => setLoanAmount(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="interestRate"
              label="Interest Rate (APR %)"
              value={interestRate}
              onChange={(val) => setInterestRate(Number(val))}
              min={0}
              step={0.5}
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
              title="Estimated Monthly Payment"
              value={`$${results.monthlyPayment.toFixed(2)}`}
              description="Your fixed monthly installment."
              highlight
            />
            <ResultCard
              title="Total Interest Paid"
              value={`$${results.totalInterest.toFixed(2)}`}
              description="Total cost of borrowing."
            />
            <ResultCard
              title="Total Repayment"
              value={`$${results.totalPaid.toFixed(2)}`}
              description="Principal + Interest."
            />

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Calculation</h3>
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
