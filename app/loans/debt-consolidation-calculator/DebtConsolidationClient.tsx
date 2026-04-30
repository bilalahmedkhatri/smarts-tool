'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function DebtConsolidationClient() {
  const [totalDebt, setTotalDebt] = useState<number>(15000);
  const [currentInterestRate, setCurrentInterestRate] = useState<number>(22);
  const [currentMonthlyPayment, setCurrentMonthlyPayment] = useState<number>(450);
  
  const [newInterestRate, setNewInterestRate] = useState<number>(10);
  const [newLoanTerm, setNewLoanTerm] = useState<number>(48); // Months

  const calculateConsolidation = () => {
    if (totalDebt <= 0 || currentMonthlyPayment <= 0) {
      return {
        newMonthlyPayment: 0,
        monthlySavings: 0,
        currentTotalInterest: 0,
        newTotalInterest: 0,
        interestSavings: 0
      };
    }

    // Current Debt Calculation (approximate time to payoff)
    const currentMonthlyRate = currentInterestRate / 100 / 12;
    let currentTotalInterest = 0;
    
    // Check if current payment covers interest
    if (currentMonthlyPayment > totalDebt * currentMonthlyRate) {
      const monthsToPayoff = Math.log(currentMonthlyPayment / (currentMonthlyPayment - totalDebt * currentMonthlyRate)) / Math.log(1 + currentMonthlyRate);
      currentTotalInterest = (Math.ceil(monthsToPayoff) * currentMonthlyPayment) - totalDebt;
    } else {
      currentTotalInterest = Infinity; // Will never pay off
    }

    // New Loan Calculation
    const newMonthlyRate = newInterestRate / 100 / 12;
    let newMonthlyPayment = 0;
    let newTotalInterest = 0;

    if (newMonthlyRate === 0) {
      newMonthlyPayment = totalDebt / newLoanTerm;
    } else {
      newMonthlyPayment = (totalDebt * newMonthlyRate) / (1 - Math.pow(1 + newMonthlyRate, -newLoanTerm));
      newTotalInterest = (newMonthlyPayment * newLoanTerm) - totalDebt;
    }

    const monthlySavings = currentMonthlyPayment - newMonthlyPayment;
    const interestSavings = currentTotalInterest === Infinity ? Infinity : Math.max(0, currentTotalInterest - newTotalInterest);

    return {
      newMonthlyPayment,
      monthlySavings,
      currentTotalInterest,
      newTotalInterest,
      interestSavings
    };
  };

  const results = calculateConsolidation();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Current Debts</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="totalDebt"
              label="Total Debt Balance ($)"
              value={totalDebt}
              onChange={(val) => setTotalDebt(Number(val))}
              min={0}
              step={500}
            />
            <CalculatorInput
              id="currentInterestRate"
              label="Current Average Interest Rate (%)"
              value={currentInterestRate}
              onChange={(val) => setCurrentInterestRate(Number(val))}
              min={0}
              step={1}
            />
            <CalculatorInput
              id="currentMonthlyPayment"
              label="Current Total Monthly Payment ($)"
              value={currentMonthlyPayment}
              onChange={(val) => setCurrentMonthlyPayment(Number(val))}
              min={0}
              step={50}
            />
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 border-t pt-6">New Consolidation Loan</h2>
          <div className="space-y-4">
            <CalculatorInput
              id="newInterestRate"
              label="New Loan Interest Rate (%)"
              value={newInterestRate}
              onChange={(val) => setNewInterestRate(Number(val))}
              min={0}
              step={0.5}
            />
            <CalculatorInput
              id="newLoanTerm"
              label="New Loan Term (Months)"
              value={newLoanTerm}
              onChange={(val) => setNewLoanTerm(Number(val))}
              min={6}
              max={120}
              step={6}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="New Monthly Payment"
              value={`$${results.newMonthlyPayment.toFixed(2)}`}
              description={`Old Payment: $${currentMonthlyPayment.toFixed(2)}`}
              highlight
            />
            <ResultCard
              title="Monthly Savings"
              value={`$${results.monthlySavings.toFixed(2)}`}
              description={results.monthlySavings > 0 ? "You save money each month." : "Your monthly payment increases."}
            />
            <ResultCard
              title="Interest Savings"
              value={results.interestSavings === Infinity ? "Infinite (Old debt never paid off)" : `$${results.interestSavings.toFixed(2)}`}
              description="How much less interest you will pay overall."
            />

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Plan</h3>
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
