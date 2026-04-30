'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function StudentLoanForgivenessClient() {
  const [loanBalance, setLoanBalance] = useState<number>(45000);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [agi, setAgi] = useState<number>(60000);
  const [program, setProgram] = useState<string>('pslf'); // 'pslf' or 'idr20' or 'idr25'
  const [paymentsMade, setPaymentsMade] = useState<number>(24);

  const calculateForgiveness = () => {
    // 1. Determine Total Required Payments
    let totalRequiredPayments = 120; // PSLF default (10 years)
    if (program === 'idr20') totalRequiredPayments = 240; // 20 years
    if (program === 'idr25') totalRequiredPayments = 300; // 25 years

    const remainingPayments = Math.max(0, totalRequiredPayments - paymentsMade);

    // 2. Estimate Monthly Payment under SAVE/IDR
    // Simplified SAVE calculation: 10% of discretionary income (AGI - 225% of Federal Poverty Guideline)
    // Assume FPL is around $15,060 for a single person in 2024
    const fpl = 15060;
    const discretionaryIncome = Math.max(0, agi - (fpl * 2.25));
    let estimatedMonthlyPayment = (discretionaryIncome * 0.10) / 12;

    // Floor at $0
    if (estimatedMonthlyPayment < 0) estimatedMonthlyPayment = 0;

    // 3. Project Loan Balance and Payments
    const monthlyRate = interestRate / 100 / 12;
    let currentBalance = loanBalance;
    let totalPaidInFuture = 0;

    for (let i = 0; i < remainingPayments; i++) {
      const interest = currentBalance * monthlyRate;
      
      // Under SAVE, unpaid interest is generally subsidized, so balance doesn't grow if payment < interest
      // For simplicity, if payment is less than interest, balance stays same. If more, it pays down principal.
      if (estimatedMonthlyPayment > interest) {
        currentBalance -= (estimatedMonthlyPayment - interest);
      }
      
      totalPaidInFuture += estimatedMonthlyPayment;

      if (currentBalance <= 0) {
        currentBalance = 0;
        break; // Paid off before forgiveness
      }
    }

    const amountForgiven = currentBalance;
    
    // If balance is 0, it means they pay it off normally before forgiveness triggers
    const actualRemainingMonths = currentBalance <= 0 ? Math.ceil(totalPaidInFuture / estimatedMonthlyPayment || 0) : remainingPayments;

    return {
      estimatedMonthlyPayment,
      amountForgiven,
      totalPaidInFuture,
      actualRemainingMonths,
      willBeForgiven: currentBalance > 0
    };
  };

  const results = calculateForgiveness();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Loan & Income Profile</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="loanBalance"
              label="Current Loan Balance ($)"
              value={loanBalance}
              onChange={(val) => setLoanBalance(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="interestRate"
              label="Average Interest Rate (%)"
              value={interestRate}
              onChange={(val) => setInterestRate(Number(val))}
              min={0}
              step={0.1}
            />
            <CalculatorInput
              id="agi"
              label="Adjusted Gross Income (AGI $)"
              value={agi}
              onChange={(val) => setAgi(Number(val))}
              min={0}
              step={1000}
            />

            <div className="flex flex-col pt-4 border-t border-slate-100">
              <label htmlFor="program" className="text-sm font-medium text-slate-700 mb-1">
                Forgiveness Program
              </label>
              <select
                id="program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value="pslf">Public Service Loan Forgiveness (120 payments)</option>
                <option value="idr20">Undergraduate IDR (240 payments / 20 yrs)</option>
                <option value="idr25">Graduate IDR (300 payments / 25 yrs)</option>
              </select>
            </div>

            <CalculatorInput
              id="paymentsMade"
              label="Qualifying Payments Already Made (Months)"
              value={paymentsMade}
              onChange={(val) => setPaymentsMade(Number(val))}
              min={0}
              max={300}
              step={1}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            
            <ResultCard
              title="Estimated Monthly IDR Payment"
              value={`$${results.estimatedMonthlyPayment.toFixed(2)}`}
              description="Based on a simplified SAVE plan calculation."
            />

            <ResultCard
              title="Projected Amount Forgiven"
              value={`$${results.amountForgiven.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description={results.willBeForgiven ? `Tax-free under PSLF, potentially taxable under standard IDR.` : 'You will pay off the loan before forgiveness.'}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Months Until Forgiveness</span>
                <span className="font-semibold text-slate-900">{results.actualRemainingMonths} months</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                <span>Total Future Payments</span>
                <span className="font-semibold text-blue-600">${results.totalPaidInFuture.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Projection</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you to track your progress.</p>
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
