"use client";

import React from 'react';
import ResultCard from '@/components/common/ResultCard';
import { formatMoney, useSettings } from '@/context/SettingsContext';
import type { TaxOutputs } from '@/lib/tax-utils';

interface TaxResultsProps {
  outputs: TaxOutputs;
}

export default function TaxResults({ outputs }: TaxResultsProps) {
  const { settings } = useSettings();
  const formatCurrency = (value: number) => formatMoney(value, { ...settings, currency: 'USD' }, 2);
  const taxBreakdown = [
    { name: 'Federal Income Tax', value: outputs.federalTax, color: '#2563eb' },
    { name: 'Illustrative State Income Tax', value: outputs.stateTax, color: '#818cf8' },
    { name: 'FICA (Social Security & Medicare)', value: outputs.ficaTax, color: '#7dd3fc' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 shrink-0">
        <ResultCard
          label="Annual Net Pay"
          value={formatCurrency(outputs.netPay)}
          subtitle="After Taxes"
          highlight
        />
        <ResultCard
          label="Monthly Take-Home"
          value={formatCurrency(outputs.monthlyNetPay)}
          subtitle="Estimated Monthly"
        />
        <ResultCard
          label="Effective Tax Rate"
          value={`${outputs.effectiveTaxRate.toFixed(1)}%`}
          subtitle="Of Gross Income"
        />
      </div>

      <div className="bg-white p-6 lg:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">Tax Breakdown</h4>
        <div className="space-y-4">
          {taxBreakdown.map((item, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-slate-600">{item.name}</span>
                <span className="font-bold text-slate-900">{formatCurrency(item.value)}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: item.color,
                    width: `${outputs.grossSalary > 0 ? (item.value / outputs.grossSalary) * 100 : 0}%`
                  }}
                ></div>
              </div>
            </div>
          ))}
          <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-lg font-black text-slate-900 tracking-tight">Total Tax Paid</span>
            <span className="text-xl font-black text-rose-500">{formatCurrency(outputs.totalTax)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
