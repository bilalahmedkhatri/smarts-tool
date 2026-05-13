"use client";

import { Plus } from 'lucide-react';
import { LoanScenario } from '../../lib/loan-utils';
import ScenarioInputGroup from './components/ScenarioInputGroup';

const COLORS = [
  { accent: 'bg-indigo-600' },
  { accent: 'bg-emerald-500' },
  { accent: 'bg-amber-500' },
  { accent: 'bg-rose-500' },
  { accent: 'bg-cyan-500' },
  { accent: 'bg-violet-500' },
];

interface LoanSidebarProps {
  loans: LoanScenario[];
  onUpdate: (id: string, updates: Partial<LoanScenario>) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

export function LoanSidebar({ loans, onUpdate, onAdd, onRemove, canRemove }: LoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-8 shadow-sm z-10 lg:sticky lg:top-8">
      {loans.map((loan, i) => (
        <div key={loan.id} className={i > 0 ? 'pt-4 border-t border-slate-100' : ''}>
          <ScenarioInputGroup
            id={loan.id}
            loan={loan}
            onUpdate={(updates) => onUpdate(loan.id, updates)}
            onRemove={canRemove ? () => onRemove(loan.id) : undefined}
            accentColor={COLORS[i % COLORS.length].accent}
          />
        </div>
      ))}

      <button
        onClick={onAdd}
        className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-300 font-bold text-xs uppercase tracking-wider transition-all"
      >
        <Plus className="w-4 h-4" />
        Add Scenario
      </button>

      <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
        <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
          Compare different interest rates, loan terms, or amounts to see which option saves you the most money over time.
        </p>
      </div>
    </aside>
  );
}
