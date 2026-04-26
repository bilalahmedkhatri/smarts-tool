import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import ResultCard from '@/components/common/ResultCard';

interface MainResultsProps {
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

export default function MainResults({ outputs, loanTerm }: MainResultsProps) {
  const pieData = [
    { name: 'Principal & Interest', value: outputs.principalAndInterest, color: '#2563eb' },
    { name: 'Property Tax', value: outputs.propertyTaxMonthly, color: '#818cf8' },
    { name: 'Home Insurance', value: outputs.homeInsuranceMonthly, color: '#7dd3fc' },
    { name: 'HOA Fees', value: outputs.hoaFeesMonthly, color: '#e2e8f0' },
  ].filter((d) => d.value > 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Main Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 shrink-0">
        <ResultCard
          label="Monthly Payment"
          value={formatCurrency(outputs.totalMonthlyPayment)}
          subtitle="Estimated"
          highlight
        />
        <ResultCard
          label="Loan Amount"
          value={formatCurrency(outputs.totalPrincipal)}
          subtitle="Principal balance"
        />
        <ResultCard
          label="Total Payoff"
          value={formatCurrency(outputs.totalCost)}
          subtitle={`Over ${loanTerm} years`}
        />
      </div>

      {/* Breakdown & Visuals */}
      <div className="flex-1 flex flex-col xl:grid xl:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {/* Payment Breakdown List */}
        <div className="bg-white p-6 lg:p-8 rounded-2xl border border-slate-200 flex flex-col gap-4 shadow-sm h-full justify-center">
          <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-2">Payment Breakdown</h4>
          
          {pieData.map((item, index) => (
            <div key={index} className="flex justify-between items-center text-sm font-medium">
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                <span>{item.name}</span>
              </div>
              <span className={`font-bold ${item.name === 'HOA Fees' ? 'text-slate-400' : 'text-slate-800'}`}>
                {formatCurrency(item.value)}
              </span>
            </div>
          ))}
          
          <div className="mt-4 pt-5 border-t border-slate-100 flex justify-between items-center">
            <span className="text-lg font-black text-slate-900 tracking-tight">Monthly Total</span>
            <span className="text-xl font-black text-blue-600">{formatCurrency(outputs.totalMonthlyPayment)}</span>
          </div>
        </div>

        {/* Visualizations */}
        <div className="flex flex-col gap-6">
          <div className="bg-white px-8 py-10 rounded-2xl border border-slate-200 flex flex-col items-center justify-center relative shadow-sm h-full">
            <div className="w-[180px] h-[180px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => formatCurrency(Number(value))}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontWeight: 500 }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">P&I</span>
                <span className="text-3xl font-black text-slate-800 mt-0.5">
                  {Math.round((outputs.principalAndInterest / outputs.totalMonthlyPayment) * 100) || 0}%
                </span>
              </div>
            </div>
            <p className="mt-8 text-[10px] font-bold text-slate-400 tracking-widest uppercase">Cost Distribution</p>
          </div>
        
          {/* Call to action card */}
          <div className="bg-blue-600 p-6 sm:p-8 rounded-2xl text-white relative overflow-hidden shadow-lg border border-blue-500/50">
             <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
             <div className="absolute -left-10 top-0 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
             <h5 className="font-extrabold text-xl leading-tight mb-2 tracking-tight relative z-10">Ready to lock in a rate?</h5>
             <p className="text-sm text-blue-100/90 mb-5 relative z-10 font-medium leading-relaxed max-w-[90%]">Lenders are competing for your business. Get your personalized quotes in 2 minutes.</p>
             <button className="bg-white text-blue-600 px-6 py-2.5 rounded shadow-lg shadow-blue-900/20 hover:bg-slate-50 transition-colors relative z-10 w-full sm:w-auto font-bold text-sm tracking-wide">
               See My Rates &rarr;
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
