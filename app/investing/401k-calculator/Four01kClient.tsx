'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function Four01kClient() {
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retirementAge, setRetirementAge] = useState<number>(65);
  const [currentBalance, setCurrentBalance] = useState<number>(25000);
  const [annualSalary, setAnnualSalary] = useState<number>(75000);
  const [contributionPercent, setContributionPercent] = useState<number>(10);
  const [employerMatchPercent, setEmployerMatchPercent] = useState<number>(50); // e.g., matches 50%
  const [employerMatchLimit, setEmployerMatchLimit] = useState<number>(6); // e.g., up to 6% of salary
  const [annualReturn, setAnnualReturn] = useState<number>(7);
  const [annualSalaryIncrease, setAnnualSalaryIncrease] = useState<number>(2);

  const calculate401k = () => {
    let balance = currentBalance;
    let totalMyContributions = 0;
    let totalEmployerContributions = 0;
    let currentTempSalary = annualSalary;

    const years = Math.max(0, retirementAge - currentAge);

    for (let i = 0; i < years; i++) {
      // Annual Contribution Calculation
      const myContribution = currentTempSalary * (contributionPercent / 100);
      
      // Employer Match Calculation
      const matchablePercentage = Math.min(contributionPercent, employerMatchLimit);
      const employerContribution = currentTempSalary * (matchablePercentage / 100) * (employerMatchPercent / 100);

      const totalAnnualContribution = myContribution + employerContribution;

      // Add contribution and calculate growth (assuming contributions are spread evenly, using simple mid-year convention or just end of year for simplicity)
      // For precision, adding contribution at end of year before interest, or spreading. We'll do simple end of year compounding.
      balance = (balance * (1 + (annualReturn / 100))) + totalAnnualContribution;

      totalMyContributions += myContribution;
      totalEmployerContributions += employerContribution;
      currentTempSalary = currentTempSalary * (1 + (annualSalaryIncrease / 100));
    }

    const totalGrowth = balance - currentBalance - totalMyContributions - totalEmployerContributions;

    return {
      balance,
      totalMyContributions,
      totalEmployerContributions,
      totalGrowth
    };
  };

  const results = calculate401k();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">401(k) Details</h2>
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
              label="Current 401(k) Balance ($)"
              value={currentBalance}
              onChange={(val) => setCurrentBalance(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="annualSalary"
              label="Current Annual Salary ($)"
              value={annualSalary}
              onChange={(val) => setAnnualSalary(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="contributionPercent"
              label="Your Contribution (% of Salary)"
              value={contributionPercent}
              onChange={(val) => setContributionPercent(Number(val))}
              min={0}
              max={100}
              step={1}
            />
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 border-t pt-6">Employer Match & Growth</h2>
          <div className="space-y-4">
            <CalculatorInput
              id="employerMatchPercent"
              label="Employer Matches (%)"
              value={employerMatchPercent}
              onChange={(val) => setEmployerMatchPercent(Number(val))}
              min={0}
              max={200}
              step={10}
            />
            <CalculatorInput
              id="employerMatchLimit"
              label="Up to (% of Salary)"
              value={employerMatchLimit}
              onChange={(val) => setEmployerMatchLimit(Number(val))}
              min={0}
              max={100}
              step={1}
            />
            <CalculatorInput
              id="annualReturn"
              label="Expected Annual Return (%)"
              value={annualReturn}
              onChange={(val) => setAnnualReturn(Number(val))}
              min={0}
              step={0.5}
            />
            <CalculatorInput
              id="annualSalaryIncrease"
              label="Expected Annual Salary Increase (%)"
              value={annualSalaryIncrease}
              onChange={(val) => setAnnualSalaryIncrease(Number(val))}
              min={0}
              step={0.5}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated Balance at Retirement"
              value={`$${results.balance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description={`At age ${retirementAge}`}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <h3 className="font-semibold text-slate-800 mb-3 border-b pb-2">Balance Breakdown</h3>
              <div className="flex justify-between items-center text-slate-600">
                <span>Starting Balance</span>
                <span className="font-semibold text-slate-900">${currentBalance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Your Contributions</span>
                <span className="font-semibold text-slate-900">${results.totalMyContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Employer Match</span>
                <span className="font-semibold text-slate-900">${results.totalEmployerContributions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                <span>Investment Growth</span>
                <span className="font-semibold text-green-600">${results.totalGrowth.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Plan</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you.</p>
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
