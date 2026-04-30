'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function PaycheckClient() {
  const [annualSalary, setAnnualSalary] = useState<number>(75000);
  const [payFrequency, setPayFrequency] = useState<number>(26); // Bi-weekly by default
  const [filingStatus, setFilingStatus] = useState<string>('single');

  const calculatePaycheck = () => {
    // Basic 2024 tax approximation logic for illustration.
    // In a real app, this should use exact bracket brackets.
    
    // Standard Deductions (approx 2024)
    const standardDeduction = filingStatus === 'single' ? 14600 : 29200;
    
    let taxableIncome = Math.max(0, annualSalary - standardDeduction);
    let federalTax = 0;

    // Very simplified tax bracket logic for demonstration
    if (filingStatus === 'single') {
      if (taxableIncome > 100525) federalTax = 16290 + (taxableIncome - 100525) * 0.24;
      else if (taxableIncome > 47150) federalTax = 5147 + (taxableIncome - 47150) * 0.22;
      else if (taxableIncome > 11600) federalTax = 1160 + (taxableIncome - 11600) * 0.12;
      else federalTax = taxableIncome * 0.10;
    } else {
      // Married Jointly approx
      if (taxableIncome > 201050) federalTax = 32580 + (taxableIncome - 201050) * 0.24;
      else if (taxableIncome > 94300) federalTax = 10294 + (taxableIncome - 94300) * 0.22;
      else if (taxableIncome > 23200) federalTax = 2320 + (taxableIncome - 23200) * 0.12;
      else federalTax = taxableIncome * 0.10;
    }

    // FICA Taxes (Social Security 6.2% up to limit, Medicare 1.45%)
    const socialSecurityLimit = 168600;
    const socialSecurityTax = Math.min(annualSalary, socialSecurityLimit) * 0.062;
    const medicareTax = annualSalary * 0.0145;

    const totalAnnualTaxes = federalTax + socialSecurityTax + medicareTax;
    const netAnnualIncome = annualSalary - totalAnnualTaxes;

    // Per Paycheck calculations
    const grossPerPaycheck = annualSalary / payFrequency;
    const federalTaxPerPaycheck = federalTax / payFrequency;
    const ficaPerPaycheck = (socialSecurityTax + medicareTax) / payFrequency;
    const netPerPaycheck = netAnnualIncome / payFrequency;

    return {
      grossPerPaycheck,
      federalTaxPerPaycheck,
      ficaPerPaycheck,
      netPerPaycheck,
      totalAnnualTaxes,
      netAnnualIncome
    };
  };

  const results = calculatePaycheck();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Salary Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="annualSalary"
              label="Gross Annual Salary ($)"
              value={annualSalary}
              onChange={(val) => setAnnualSalary(Number(val))}
              min={0}
              step={1000}
            />
            
            <div className="flex flex-col">
              <label htmlFor="payFrequency" className="text-sm font-medium text-slate-700 mb-1">
                Pay Frequency
              </label>
              <select
                id="payFrequency"
                value={payFrequency}
                onChange={(e) => setPayFrequency(Number(e.target.value))}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value={52}>Weekly (52/yr)</option>
                <option value={26}>Bi-weekly (26/yr)</option>
                <option value={24}>Semi-monthly (24/yr)</option>
                <option value={12}>Monthly (12/yr)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label htmlFor="filingStatus" className="text-sm font-medium text-slate-700 mb-1">
                Filing Status
              </label>
              <select
                id="filingStatus"
                value={filingStatus}
                onChange={(e) => setFilingStatus(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated Take-Home Pay"
              value={`$${results.netPerPaycheck.toFixed(2)}`}
              description="Per Paycheck"
              highlight
            />

            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Gross Pay</span>
                <span className="font-semibold text-slate-900">${results.grossPerPaycheck.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Federal Tax</span>
                <span className="font-semibold text-red-600">-${results.federalTaxPerPaycheck.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>FICA (Soc. Sec + Med)</span>
                <span className="font-semibold text-red-600">-${results.ficaPerPaycheck.toFixed(2)}</span>
              </div>
            </div>

            <ResultCard
              title="Annual Take-Home Pay"
              value={`$${results.netAnnualIncome.toFixed(2)}`}
              description={`Total annual taxes: $${results.totalAnnualTaxes.toFixed(2)}`}
            />

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Results</h3>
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
