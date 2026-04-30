'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function CompoundInterestClient() {
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [interestRate, setInterestRate] = useState<number>(7.0);
  const [yearsToGrow, setYearsToGrow] = useState<number>(20);

  const calculateCompound = () => {
    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = yearsToGrow * 12;

    let futureValueInitial = 0;
    let futureValueContributions = 0;

    if (monthlyRate === 0) {
      futureValueInitial = initialInvestment;
      futureValueContributions = monthlyContribution * totalMonths;
    } else {
      futureValueInitial = initialInvestment * Math.pow(1 + monthlyRate, totalMonths);
      futureValueContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
    }

    const futureBalance = futureValueInitial + futureValueContributions;
    const totalPrincipal = initialInvestment + (monthlyContribution * totalMonths);
    const totalInterestEarned = futureBalance - totalPrincipal;

    return {
      futureBalance,
      totalPrincipal,
      totalInterestEarned
    };
  };

  const results = calculateCompound();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Investment Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="initialInvestment"
              label="Initial Investment ($)"
              value={initialInvestment}
              onChange={(val) => setInitialInvestment(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="monthlyContribution"
              label="Monthly Contribution ($)"
              value={monthlyContribution}
              onChange={(val) => setMonthlyContribution(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="interestRate"
              label="Estimated Interest Rate (%)"
              value={interestRate}
              onChange={(val) => setInterestRate(Number(val))}
              min={0}
              step={0.5}
            />
            <CalculatorInput
              id="yearsToGrow"
              label="Years to Grow"
              value={yearsToGrow}
              onChange={(val) => setYearsToGrow(Number(val))}
              min={1}
              max={100}
              step={1}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Future Balance"
              value={`$${results.futureBalance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description={`After ${yearsToGrow} years`}
              highlight
            />
            <ResultCard
              title="Total Principal"
              value={`$${results.totalPrincipal.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description="Your money invested"
            />
            <ResultCard
              title="Total Interest Earned"
              value={`$${results.totalInterestEarned.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description="Growth from compound interest"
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
