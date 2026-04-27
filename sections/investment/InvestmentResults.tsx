"use client";

import dynamic from 'next/dynamic';
import { InvestmentResults as IResults } from '../../lib/investment-utils';
import ResultCard from '../../components/common/ResultCard';
import SectionHeader from '../../components/common/SectionHeader';
import { TrendingUp, Coins, BarChart3 } from 'lucide-react';

// Dynamically import Recharts to avoid SSR issues
const AreaChart = dynamic(() => import('recharts').then(mod => mod.AreaChart), { ssr: false });
const Area = dynamic(() => import('recharts').then(mod => mod.Area), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });

interface InvestmentResultsProps {
  results: IResults;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export function InvestmentResults({ results }: InvestmentResultsProps) {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <SectionHeader
        title="Wealth Projection"
        description="See how your money grows over time with compound interest."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <ResultCard
          label="End Balance"
          value={formatCurrency(results.endBalance)}
          subtitle="Estimated total"
          icon={<TrendingUp className="w-5 h-5 text-indigo-600" />}
          trend={{ value: "Target", isPositive: true }}
        />
        <ResultCard
          label="Total Contributions"
          value={formatCurrency(results.totalContributions)}
          subtitle="Amount you invested"
          icon={<Coins className="w-5 h-5 text-amber-600" />}
        />
        <ResultCard
          label="Total Interest"
          value={formatCurrency(results.totalInterest)}
          subtitle="Growth from returns"
          icon={<BarChart3 className="w-5 h-5 text-emerald-600" />}
          trend={{ value: `${Math.round((results.totalInterest / results.endBalance) * 100)}% of total`, isPositive: true }}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider">Growth Over Time</h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={results.yearlyBreakdown}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorContributions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="year" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                tickFormatter={(value) => `$${value/1000}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  padding: '12px'
                }}
                formatter={(value: any) => formatCurrency(Number(value))}
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                name="Total Balance"
                stroke="#4f46e5" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
              />
              <Area 
                type="monotone" 
                dataKey="totalContributions" 
                name="Contributions"
                stroke="#94a3b8" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorContributions)" 
                strokeDasharray="5 5"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Compound Magic</p>
              <h3 className="text-xl font-bold">Your money multiplied by <span className="text-indigo-400">{(results.endBalance / results.totalContributions).toFixed(1)}x</span></h3>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Interest Earned</p>
              <p className="text-3xl font-bold text-emerald-400">{formatCurrency(results.totalInterest)}</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      </div>
    </div>
  );
}
