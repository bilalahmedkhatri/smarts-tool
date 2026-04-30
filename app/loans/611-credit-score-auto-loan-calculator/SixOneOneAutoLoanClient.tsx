'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function SixOneOneAutoLoanClient() {
  const [carPrice, setCarPrice] = useState<number>(25000);
  const [downPayment, setDownPayment] = useState<number>(2500);
  const [tradeInValue, setTradeInValue] = useState<number>(0);
  const [loanTerm, setLoanTerm] = useState<number>(60);
  const [carCondition, setCarCondition] = useState<string>('used');

  const calculateAutoLoan = () => {
    // Determine average subprime APR based on condition
    const estimatedAPR = carCondition === 'new' ? 12.5 : 18.5;
    
    const principal = Math.max(0, carPrice - downPayment - tradeInValue);

    if (principal <= 0) {
      return {
        principal: 0,
        estimatedAPR,
        monthlyPayment: 0,
        totalInterest: 0,
        totalCost: carPrice
      };
    }

    const monthlyRate = estimatedAPR / 100 / 12;
    const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm));
    const totalInterest = (monthlyPayment * loanTerm) - principal;
    const totalCost = carPrice + totalInterest;

    return {
      principal,
      estimatedAPR,
      monthlyPayment,
      totalInterest,
      totalCost
    };
  };

  const results = calculateAutoLoan();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Auto Loan Details</h2>
          
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
            <strong>Subprime Note:</strong> With a 611 credit score, you are generally placed in the subprime tier. This calculator uses industry averages of ~12.5% for new cars and ~18.5% for used cars.
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex flex-col mb-4">
              <label htmlFor="carCondition" className="text-sm font-medium text-slate-700 mb-1">
                Vehicle Condition
              </label>
              <select
                id="carCondition"
                value={carCondition}
                onChange={(e) => setCarCondition(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value="new">New Car (Est. 12.5% APR)</option>
                <option value="used">Used Car (Est. 18.5% APR)</option>
              </select>
            </div>

            <CalculatorInput
              id="carPrice"
              label="Vehicle Price ($)"
              value={carPrice}
              onChange={(val) => setCarPrice(Number(val))}
              min={0}
              step={500}
            />
            <CalculatorInput
              id="downPayment"
              label="Down Payment ($)"
              value={downPayment}
              onChange={(val) => setDownPayment(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="tradeInValue"
              label="Trade-In Value ($)"
              value={tradeInValue}
              onChange={(val) => setTradeInValue(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="loanTerm"
              label="Loan Term (Months)"
              value={loanTerm}
              onChange={(val) => setLoanTerm(Number(val))}
              min={12}
              max={96}
              step={12}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            
            <ResultCard
              title="Estimated Monthly Payment"
              value={`$${results.monthlyPayment.toFixed(2)}`}
              description={`For ${loanTerm} months at ~${results.estimatedAPR}% APR`}
              highlight
            />

            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Loan Amount</span>
                <span className="font-semibold text-slate-900">${results.principal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Interest Paid</span>
                <span className="font-semibold text-red-600">${results.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                <span>Total Cost of Car</span>
                <span className="font-semibold text-slate-900">${results.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Calculation</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you to take to the dealership.</p>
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
