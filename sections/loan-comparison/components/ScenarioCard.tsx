"use client";

import { CheckCircle2, Trophy } from 'lucide-react';
import { LoanComparisonResult } from '../../../lib/loan-utils';
import { useSettings } from '@/context/SettingsContext';

interface ScenarioCardProps {
  id: string;
  results: LoanComparisonResult;
  isWinner: boolean;
  rank: number;
  accentColor: string;
  bgColor: string;
  borderColor: string;
}

export default function ScenarioCard({
  id,
  results,
  isWinner,
  rank,
  accentColor,
  bgColor,
  borderColor,
}: ScenarioCardProps) {
  const { formatMoney } = useSettings();

  return (
    <div className={`p-6 sm:p-8 rounded-2xl border-2 transition-all ${isWinner ? borderColor + ' ' + bgColor : 'border-slate-100 bg-white'}`}>
      <div className="flex justify-between items-start mb-6">
        <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center font-black ${accentColor}`}>
          {id}
        </div>
        <div className="flex items-center gap-2">
          {isWinner && (
            <span className={`flex items-center gap-1.5 px-3 py-1 text-white text-[10px] font-bold uppercase tracking-wider rounded-full ${accentColor}`}>
              <Trophy className="w-3 h-3" /> Best
            </span>
          )}
          {rank > 1 && (
            <span className="flex items-center px-2.5 py-1 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-full bg-slate-100">
              #{rank}
            </span>
          )}
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Monthly Payment</p>
          <p className="text-2xl sm:text-3xl font-black text-slate-800">{formatMoney(results.monthlyPayment)}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Interest</p>
            <p className="text-sm font-bold text-slate-700">{formatMoney(results.totalInterest)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Cost</p>
            <p className="text-sm font-bold text-slate-700">{formatMoney(results.totalCost)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
