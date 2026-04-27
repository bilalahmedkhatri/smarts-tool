"use client";

import { LoanScenario } from '../../lib/loan-utils';
import ScenarioInputGroup from './components/ScenarioInputGroup';

interface LoanSidebarProps {
  loanA: LoanScenario;
  loanB: LoanScenario;
  onUpdateA: (updates: Partial<LoanScenario>) => void;
  onUpdateB: (updates: Partial<LoanScenario>) => void;
}

export function LoanSidebar({ loanA, loanB, onUpdateA, onUpdateB }: LoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-8 shadow-sm z-10 lg:sticky lg:top-8">
      <ScenarioInputGroup 
        id="A" 
        loan={loanA} 
        onUpdate={onUpdateA} 
        accentColor="bg-indigo-600" 
      />

      <div className="pt-4 border-t border-slate-100">
        <ScenarioInputGroup 
          id="B" 
          loan={loanB} 
          onUpdate={onUpdateB} 
          accentColor="bg-emerald-500" 
        />
      </div>

      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
        <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
          Compare different interest rates, loan terms, or amounts to see which option saves you the most money over time.
        </p>
      </div>
    </aside>
  );
}
