"use client";

import React from 'react';
import SectionHeader from '@/components/common/SectionHeader';
import { formatMoney, useSettings } from '@/context/SettingsContext';
import type { TaxOutputs } from '@/lib/tax-utils';

interface TaxBreakdownProps {
  outputs: TaxOutputs;
}

export default function TaxBreakdown({ outputs }: TaxBreakdownProps) {
  const { settings } = useSettings();
  const formatCurrency = (value: number) => formatMoney(value, { ...settings, currency: 'USD' }, 2);
  const rows = [
    { label: 'Gross Annual Salary', value: outputs.grossSalary, isBold: true },
    { label: 'Pre-Tax Deductions', value: -outputs.preTaxDeductions, color: 'text-rose-500' },
    { label: 'Taxable Income', value: outputs.taxableIncome, isBold: true, indent: false },
    { label: 'Federal Income Tax', value: -outputs.federalTax, color: 'text-rose-500' },
    { label: 'Illustrative State Income Tax', value: -outputs.stateTax, color: 'text-rose-500' },
    { label: 'FICA (Social Security)', value: -outputs.socialSecurityTax, color: 'text-rose-500' },
    { label: 'FICA (Medicare including additional tax)', value: -outputs.medicareTax, color: 'text-rose-500' },
    { label: 'Total Net Pay (Annual)', value: outputs.netPay, isBold: true, isTotal: true },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-lg font-bold text-slate-800">Detailed Take-Home Pay Breakdown</h3>
        <p className="text-sm text-slate-500">A line-by-line view of your taxes and deductions</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, idx) => (
              <tr 
                key={idx} 
                className={`${row.isTotal ? 'bg-blue-50/50' : 'hover:bg-slate-50/50'} transition-colors`}
              >
                <td className={`px-6 py-4 text-sm ${row.isBold ? 'font-bold text-slate-900' : 'text-slate-600'} ${row.indent ? 'pl-10' : ''}`}>
                  {row.label}
                </td>
                <td className={`px-6 py-4 text-sm text-right tabular-nums ${row.isBold ? 'font-bold text-slate-900' : 'text-slate-600'} ${row.color || ''}`}>
                  {formatCurrency(row.value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-blue-600 text-white">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-blue-100 text-xs font-bold uppercase tracking-widest">Monthly Take-Home Pay</p>
            <p className="text-3xl font-black">{formatCurrency(outputs.monthlyNetPay)}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-xs font-bold uppercase tracking-widest">Bi-Weekly Pay</p>
            <p className="text-xl font-bold">{formatCurrency(outputs.netPay / 26)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
