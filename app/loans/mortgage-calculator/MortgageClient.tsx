'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function MortgageClient() {
  const [homePrice, setHomePrice] = useState<number>(400000);
  const [downPayment, setDownPayment] = useState<number>(80000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTerm, setLoanTerm] = useState<number>(30); // Years
  const [annualPropertyTax, setAnnualPropertyTax] = useState<number>(4000);
  const [annualHomeInsurance, setAnnualHomeInsurance] = useState<number>(1200);

  const calculateMortgage = () => {
    const principalAmount = Math.max(0, homePrice - downPayment);
    
    if (principalAmount <= 0) {
      return {
        monthlyPrincipalAndInterest: 0,
        monthlyTax: annualPropertyTax / 12,
        monthlyInsurance: annualHomeInsurance / 12,
        totalMonthlyPayment: (annualPropertyTax / 12) + (annualHomeInsurance / 12),
        totalInterest: 0,
        totalPrincipal: 0
      };
    }

    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = loanTerm * 12;
    
    let monthlyPrincipalAndInterest = 0;
    let totalInterest = 0;

    if (monthlyRate === 0) {
      monthlyPrincipalAndInterest = principalAmount / totalMonths;
      totalInterest = 0;
    } else {
      monthlyPrincipalAndInterest = (principalAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));
      totalInterest = (monthlyPrincipalAndInterest * totalMonths) - principalAmount;
    }

    const monthlyTax = annualPropertyTax / 12;
    const monthlyInsurance = annualHomeInsurance / 12;
    const totalMonthlyPayment = monthlyPrincipalAndInterest + monthlyTax + monthlyInsurance;

    return {
      monthlyPrincipalAndInterest,
      monthlyTax,
      monthlyInsurance,
      totalMonthlyPayment,
      totalInterest,
      totalPrincipal: principalAmount
    };
  };

  const results = calculateMortgage();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Home & Loan Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="homePrice"
              label="Home Price ($)"
              value={homePrice}
              onChange={(val) => setHomePrice(Number(val))}
              min={0}
              step={5000}
            />
            <CalculatorInput
              id="downPayment"
              label="Down Payment ($)"
              value={downPayment}
              onChange={(val) => setDownPayment(Number(val))}
              min={0}
              step={1000}
            />
            <CalculatorInput
              id="interestRate"
              label="Interest Rate (APR %)"
              value={interestRate}
              onChange={(val) => setInterestRate(Number(val))}
              min={0}
              step={0.1}
            />
            <CalculatorInput
              id="loanTerm"
              label="Loan Term (Years)"
              value={loanTerm}
              onChange={(val) => setLoanTerm(Number(val))}
              min={5}
              max={50}
              step={5}
            />
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 border-t pt-6">Taxes & Insurance</h2>
          <div className="space-y-4">
            <CalculatorInput
              id="annualPropertyTax"
              label="Annual Property Tax ($)"
              value={annualPropertyTax}
              onChange={(val) => setAnnualPropertyTax(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="annualHomeInsurance"
              label="Annual Home Insurance ($)"
              value={annualHomeInsurance}
              onChange={(val) => setAnnualHomeInsurance(Number(val))}
              min={0}
              step={100}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated Monthly Payment"
              value={`$${results.totalMonthlyPayment.toFixed(2)}`}
              description="Principal, Interest, Taxes & Insurance"
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Principal & Interest</span>
                <span className="font-semibold text-slate-900">${results.monthlyPrincipalAndInterest.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Property Tax</span>
                <span className="font-semibold text-slate-900">${results.monthlyTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Home Insurance</span>
                <span className="font-semibold text-slate-900">${results.monthlyInsurance.toFixed(2)}</span>
              </div>
            </div>

            <ResultCard
              title="Total Interest Paid"
              value={`$${results.totalInterest.toFixed(2)}`}
              description="Cost of borrowing over the loan term."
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
