"use client";

import { CheckCircle2 } from 'lucide-react';
import { LoanComparisonResult } from '../../../lib/loan-utils';

interface ScenarioCardProps {
  id: 'A' | 'B';
  results: LoanComparisonResult;
  isWinner: boolean;
  accentColor: string;
  bgColor: string;
  borderColor: string;
}

const formatCurrency = (val: number) => 
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

export default function ScenarioCard({ 
  id, 
  results, 
  isWinner, 
  accentColor, 
  bgColor, 
  borderColor 
}: ScenarioCardProps) {
  return (
    <div className={`p-8 rounded-3xl border-2 transition-all ${isWinner ? borderColor + ' ' + bgColor : 'border-slate-100 bg-white'}`}>
      <div className="flex justify-between items-start mb-6">
        <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center font-black ${accentColor}`}>
          {id}
        </div>
        {isWinner && (
          <span className={`flex items-center gap-1.5 px-3 py-1 text-white text-[10px] font-bold uppercase tracking-wider rounded-full ${accentColor}`}>
            <CheckCircle2 className="w-3 h-3" /> Best Value
          </span>
        )}
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Monthly Payment</p>
          <p className="text-3xl font-black text-slate-800">{formatCurrency(results.monthlyPayment)}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Interest</p>
            <p className="text-sm font-bold text-slate-700">{formatCurrency(results.totalInterest)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Cost</p>
            <p className="text-sm font-bold text-slate-700">{formatCurrency(results.totalCost)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
