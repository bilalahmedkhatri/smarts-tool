"use client";

import React, { useMemo, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Table } from 'lucide-react';
import SectionHeader from '@/components/common/SectionHeader';

interface AmortizationDetailsProps {
  schedule: any[];
  outputs: any;
  loanTerm: number;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export default function AmortizationDetails({ schedule, outputs, loanTerm }: AmortizationDetailsProps) {
  const [showTable, setShowTable] = useState(false);

  // Yearly summary for the chart
  const yearlySchedule = useMemo(() => {
    const yearly = [];
    const groupedByYear = schedule.reduce((acc, row) => {
      if (!acc[row.year]) {
        acc[row.year] = { year: row.year, balance: row.balance, totalInterest: row.totalInterest, principalPaid: 0 };
      }
      acc[row.year].balance = row.balance;
      acc[row.year].totalInterest = row.totalInterest;
      acc[row.year].principalPaid += row.principal;
      return acc;
    }, {} as Record<number, any>);

    let cumulativePrincipal = 0;
    for (const year in groupedByYear) {
      cumulativePrincipal += groupedByYear[year].principalPaid;
      yearly.push({
        year: groupedByYear[year].year,
        balance: Math.round(groupedByYear[year].balance),
        totalInterest: Math.round(groupedByYear[year].totalInterest),
        principalPaid: Math.round(cumulativePrincipal),
      });
    }
    return yearly;
  }, [schedule]);

  return (
    <div className="flex flex-col gap-6">
      {/* Chart Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mt-2">
        <SectionHeader
          title="Amortization Schedule"
          description={`Principal vs Interest over ${loanTerm} years`}
          rightElement={
            <div className="text-left sm:text-right bg-slate-50 border border-slate-100 rounded-lg px-4 py-2">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Total Interest</span>
               <span className="text-xl font-black text-rose-500 tracking-tight">{formatCurrency(outputs.totalInterest)}</span>
            </div>
          }
        />

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={yearlySchedule}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="year" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                tickFormatter={(value) => `$${value >= 1000 ? (value / 1000) + 'k' : value}`}
                dx={-10}
              />
              <Tooltip 
                formatter={(value: any) => formatCurrency(Number(value))}
                labelFormatter={(label) => `Year: ${label}`}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontSize: '13px', fontWeight: 600 }}
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                name="Remaining Balance" 
                stroke="#2563eb" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
              />
              <Area 
                type="monotone" 
                dataKey="totalInterest" 
                name="Cumulative Interest" 
                stroke="#f43f5e" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorInterest)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mt-2">
        <SectionHeader
          title="Yearly Breakdown"
          description="Detailed principal and interest paydown"
          rightElement={
            <button
              onClick={() => setShowTable(!showTable)}
              className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest"
            >
              <Table className="w-4 h-4" />
              {showTable ? 'Hide Table' : 'Show Table'}
            </button>
          }
        />

        {showTable && (
          <div className="overflow-x-auto border border-slate-100 rounded-xl animate-in fade-in duration-300">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Year</th>
                  <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Principal Paid</th>
                  <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Interest Paid</th>
                  <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {yearlySchedule.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-700">{row.year}</td>
                    <td className="px-4 py-3 text-slate-600 font-medium">{formatCurrency(row.principalPaid)}</td>
                    <td className="px-4 py-3 text-slate-600 font-medium">{formatCurrency(row.totalInterest)}</td>
                    <td className="px-4 py-3 font-bold text-blue-600">{formatCurrency(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
