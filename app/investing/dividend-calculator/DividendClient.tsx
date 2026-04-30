'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function DividendClient() {
  const [initialInvestment, setInitialInvestment] = useState<number>(10000);
  const [annualContribution, setAnnualContribution] = useState<number>(1200);
  const [dividendYield, setDividendYield] = useState<number>(4.0);
  const [stockGrowthRate, setStockGrowthRate] = useState<number>(3.0);
  const [yearsToGrow, setYearsToGrow] = useState<number>(20);
  const [reinvestDividends, setReinvestDividends] = useState<boolean>(true);

  const calculateDividend = () => {
    let balance = initialInvestment;
    let totalDividends = 0;
    let totalContributions = initialInvestment;

    for (let i = 0; i < yearsToGrow; i++) {
      // Add annual contribution at start of year for simplicity
      balance += annualContribution;
      totalContributions += annualContribution;

      // Calculate stock appreciation
      const appreciation = balance * (stockGrowthRate / 100);
      
      // Calculate dividends
      const dividends = balance * (dividendYield / 100);
      totalDividends += dividends;

      // Update balance
      balance += appreciation;
      if (reinvestDividends) {
        balance += dividends;
      }
    }

    const finalAnnualDividend = balance * (dividendYield / 100);

    return {
      balance,
      totalContributions,
      totalDividends,
      finalAnnualDividend
    };
  };

  const results = calculateDividend();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Dividend Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="initialInvestment"
              label="Starting Principal ($)"
              value={initialInvestment}
              onChange={(val) => setInitialInvestment(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="annualContribution"
              label="Annual Contribution ($)"
              value={annualContribution}
              onChange={(val) => setAnnualContribution(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="dividendYield"
              label="Annual Dividend Yield (%)"
              value={dividendYield}
              onChange={(val) => setDividendYield(Number(val))}
              min={0}
              step={0.1}
            />
            <CalculatorInput
              id="stockGrowthRate"
              label="Expected Annual Stock Price Growth (%)"
              value={stockGrowthRate}
              onChange={(val) => setStockGrowthRate(Number(val))}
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

            <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
              <input
                type="checkbox"
                id="reinvestDividends"
                checked={reinvestDividends}
                onChange={(e) => setReinvestDividends(e.target.checked)}
                className="w-5 h-5 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="reinvestDividends" className="text-sm font-medium text-slate-700 cursor-pointer">
                Reinvest Dividends (DRIP)
              </label>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Final Portfolio Value"
              value={`$${results.balance.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`}
              description={`After ${yearsToGrow} years`}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <h3 className="font-semibold text-slate-800 mb-3 border-b pb-2">Dividend Breakdown</h3>
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Principal Invested</span>
                <span className="font-semibold text-slate-900">${results.totalContributions.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Dividends Earned</span>
                <span className="font-semibold text-green-600">${results.totalDividends.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                <span>Final Annual Dividend Income</span>
                <span className="font-semibold text-blue-600">${results.finalAnnualDividend.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Results</h3>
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
