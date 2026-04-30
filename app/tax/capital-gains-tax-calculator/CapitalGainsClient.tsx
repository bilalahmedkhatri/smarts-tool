'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function CapitalGainsClient() {
  const [purchasePrice, setPurchasePrice] = useState<number>(10000);
  const [salePrice, setSalePrice] = useState<number>(25000);
  const [holdingPeriod, setHoldingPeriod] = useState<string>('long'); // 'short' or 'long'
  const [taxableIncome, setTaxableIncome] = useState<number>(85000);
  const [filingStatus, setFilingStatus] = useState<string>('single');

  const calculateCapitalGains = () => {
    const totalGain = salePrice - purchasePrice;
    
    if (totalGain <= 0) {
      return {
        totalGain,
        taxOwed: 0,
        netProfit: totalGain,
        taxRateApplied: 0,
        taxType: 'None (Capital Loss or Break-Even)'
      };
    }

    let taxRateApplied = 0;
    let taxOwed = 0;
    let taxType = '';

    if (holdingPeriod === 'short') {
      // Short-term gains are taxed at ordinary income tax brackets
      // Very simplified approximation for 2024
      taxType = 'Short-Term (Ordinary Income Rate)';
      if (filingStatus === 'single') {
        if (taxableIncome > 609350) taxRateApplied = 37;
        else if (taxableIncome > 243725) taxRateApplied = 35;
        else if (taxableIncome > 191950) taxRateApplied = 32;
        else if (taxableIncome > 100525) taxRateApplied = 24;
        else if (taxableIncome > 47150) taxRateApplied = 22;
        else if (taxableIncome > 11600) taxRateApplied = 12;
        else taxRateApplied = 10;
      } else {
        // Married Jointly
        if (taxableIncome > 731200) taxRateApplied = 37;
        else if (taxableIncome > 487450) taxRateApplied = 35;
        else if (taxableIncome > 383900) taxRateApplied = 32;
        else if (taxableIncome > 201050) taxRateApplied = 24;
        else if (taxableIncome > 94300) taxRateApplied = 22;
        else if (taxableIncome > 23200) taxRateApplied = 12;
        else taxRateApplied = 10;
      }
    } else {
      // Long-term gains have specific brackets: 0%, 15%, 20%
      taxType = 'Long-Term Capital Gains Rate';
      if (filingStatus === 'single') {
        if (taxableIncome <= 47025) taxRateApplied = 0;
        else if (taxableIncome <= 518900) taxRateApplied = 15;
        else taxRateApplied = 20;
      } else {
        if (taxableIncome <= 94050) taxRateApplied = 0;
        else if (taxableIncome <= 583750) taxRateApplied = 15;
        else taxRateApplied = 20;
      }
    }

    taxOwed = totalGain * (taxRateApplied / 100);
    const netProfit = totalGain - taxOwed;

    return {
      totalGain,
      taxOwed,
      netProfit,
      taxRateApplied,
      taxType
    };
  };

  const results = calculateCapitalGains();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Asset Details</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="purchasePrice"
              label="Purchase Price / Cost Basis ($)"
              value={purchasePrice}
              onChange={(val) => setPurchasePrice(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="salePrice"
              label="Sale Price ($)"
              value={salePrice}
              onChange={(val) => setSalePrice(Number(val))}
              min={0}
              step={100}
            />
            
            <div className="flex flex-col">
              <label htmlFor="holdingPeriod" className="text-sm font-medium text-slate-700 mb-1">
                Holding Period
              </label>
              <select
                id="holdingPeriod"
                value={holdingPeriod}
                onChange={(e) => setHoldingPeriod(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-800"
              >
                <option value="long">More than 1 year (Long-term)</option>
                <option value="short">1 year or less (Short-term)</option>
              </select>
            </div>
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 border-t pt-6">Taxpayer Details</h2>
          <div className="space-y-4">
            <CalculatorInput
              id="taxableIncome"
              label="Ordinary Taxable Income ($)"
              value={taxableIncome}
              onChange={(val) => setTaxableIncome(Number(val))}
              min={0}
              step={1000}
            />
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
            {results.totalGain <= 0 ? (
              <div className="p-4 bg-yellow-50 text-yellow-800 rounded-lg border border-yellow-200">
                You sold this asset at a loss or broke even. No capital gains tax is owed. You may be able to use this capital loss to offset other gains or up to $3,000 of ordinary income.
              </div>
            ) : (
              <>
                <ResultCard
                  title="Estimated Tax Owed"
                  value={`$${results.taxOwed.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  description={`At ${results.taxRateApplied}% (${results.taxType})`}
                  highlight
                />
                
                <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
                  <div className="flex justify-between items-center text-slate-600">
                    <span>Total Gain</span>
                    <span className="font-semibold text-slate-900">${results.totalGain.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                    <span>Net Profit After Tax</span>
                    <span className="font-semibold text-green-600">${results.netProfit.toLocaleString()}</span>
                  </div>
                </div>
              </>
            )}

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Calculation</h3>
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
