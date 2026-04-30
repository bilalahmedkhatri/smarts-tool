'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function CreditUtilizationClient() {
  const [totalBalance, setTotalBalance] = useState<number>(3500);
  const [totalLimit, setTotalLimit] = useState<number>(10000);

  const calculateUtilization = () => {
    if (totalLimit <= 0) {
      return {
        ratio: 0,
        status: 'N/A',
        statusColor: 'text-slate-600',
        target30: 0,
        target10: 0
      };
    }

    const ratio = (totalBalance / totalLimit) * 100;
    
    let status = '';
    let statusColor = '';

    if (ratio <= 10) {
      status = 'Excellent';
      statusColor = 'text-green-600';
    } else if (ratio <= 30) {
      status = 'Good';
      statusColor = 'text-blue-600';
    } else if (ratio <= 50) {
      status = 'Fair / Warning';
      statusColor = 'text-yellow-600';
    } else {
      status = 'Poor / High Risk';
      statusColor = 'text-red-600';
    }

    const target30 = totalLimit * 0.30;
    const target10 = totalLimit * 0.10;

    return {
      ratio,
      status,
      statusColor,
      target30,
      target10
    };
  };

  const results = calculateUtilization();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Your Credit Profile</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="totalBalance"
              label="Total Balances Across All Cards ($)"
              value={totalBalance}
              onChange={(val) => setTotalBalance(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="totalLimit"
              label="Total Combined Credit Limit ($)"
              value={totalLimit}
              onChange={(val) => setTotalLimit(Number(val))}
              min={1}
              step={500}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Utilization Ratio"
              value={`${results.ratio.toFixed(1)}%`}
              description={<span className={results.statusColor}>Impact: {results.status}</span>}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <h3 className="font-semibold text-slate-800 mb-3 border-b pb-2">Target Balances for Better Scores</h3>
              <div className="flex justify-between items-center text-slate-600">
                <span>To hit "Good" (Under 30%)</span>
                <span className="font-semibold text-slate-900">Max ${results.target30.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>To hit "Excellent" (Under 10%)</span>
                <span className="font-semibold text-slate-900">Max ${results.target10.toFixed(0)}</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Calculation</h3>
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
