'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function RothIraClient() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [currentBalance, setCurrentBalance] = useState<number>(10000);
  const [annualContribution, setAnnualContribution] = useState<number>(7000);
  const [annualReturn, setAnnualReturn] = useState<number>(7);

  const calculateRothIra = () => {
    const years = Math.max(0, retirementAge - currentAge);
    const monthsToInvest = years * 12;
    const monthlyRate = annualReturn / 100 / 12;
    const monthlyContribution = annualContribution / 12;

    let balance = currentBalance;
    let totalContributions = currentBalance;

    if (monthlyRate === 0) {
      balance += monthlyContribution * monthsToInvest;
      totalContributions += monthlyContribution * monthsToInvest;
    } else {
      balance = currentBalance * Math.pow(1 + monthlyRate, monthsToInvest) +
                monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToInvest) - 1) / monthlyRate);
      totalContributions += monthlyContribution * monthsToInvest;
    }

    const totalGrowth = balance - totalContributions;

    return {
      balance,
      totalContributions,
      totalGrowth,
      years
    };
  };

  const results = calculateRothIra();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Roth IRA Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="currentAge"
              label="Current Age"
              value={currentAge}
              onChange={(val) => setCurrentAge(Number(val))}
              min={18}
              max={100}
              step={1}
            />
            <CalculatorInput
              id="retirementAge"
              label="Retirement Age"
              value={retirementAge}
              onChange={(val) => setRetirementAge(Number(val))}
              min={currentAge}
              max={100}
              step={1}
            />
            <CalculatorInput
              id="currentBalance"
              label="Current Balance ($)"
              value={currentBalance}
              onChange={(val) => setCurrentBalance(Number(val))}
              min={0}
              step={500}
            />
            <CalculatorInput
              id="annualContribution"
              label="Annual Contribution ($)"
              value={annualContribution}
              onChange={(val) => setAnnualContribution(Number(val))}
              min={0}
              max={8000} // IRS Limit approx
              step={500}
            />
            <CalculatorInput
              id="annualReturn"
              label="Expected Annual Return (%)"
              value={annualReturn}
              onChange={(val) => setAnnualReturn(Number(val))}
              min={0}
              step={0.5}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated Tax-Free Balance"
              value={`$${results.balance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description={`At age ${retirementAge} (${results.years} years from now).`}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Contributions</span>
                <span className="font-semibold text-slate-900">${results.totalContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Tax-Free Growth</span>
                <span className="font-semibold text-green-600">${results.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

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
