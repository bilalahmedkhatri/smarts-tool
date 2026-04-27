"use client";

import { Landmark, Percent, Calendar } from 'lucide-react';
import { LoanScenario } from '../../../lib/loan-utils';
import CalculatorInput from '../../../components/common/CalculatorInput';

interface ScenarioInputGroupProps {
  id: 'A' | 'B';
  loan: LoanScenario;
  onUpdate: (updates: Partial<LoanScenario>) => void;
  accentColor: string;
}

export default function ScenarioInputGroup({ id, loan, onUpdate, accentColor }: ScenarioInputGroupProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
        <div className={`w-6 h-6 rounded text-white flex items-center justify-center text-[10px] font-black ${accentColor}`}>
          {id}
        </div>
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Scenario {id}</h2>
      </div>
      
      <CalculatorInput
        label="Loan Amount"
        value={loan.amount}
        onChange={(v) => onUpdate({ amount: v })}
        icon={<Landmark className="w-4 h-4" />}
        suffix="$"
        min={1000}
      />
      
      <div className="grid grid-cols-2 gap-4">
        <CalculatorInput
          label="Rate (%)"
          value={loan.interestRate}
          onChange={(v) => onUpdate({ interestRate: v })}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          step="0.1"
        />
        <CalculatorInput
          label="Term"
          value={loan.termYears}
          onChange={(v) => onUpdate({ termYears: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="yr"
        />
      </div>
    </div>
  );
}
