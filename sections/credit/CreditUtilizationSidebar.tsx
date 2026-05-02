"use client";

import React from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import { CreditUtilizationInputs } from '@/hooks/useCreditUtilizationCalculator';

interface CreditUtilizationSidebarProps {
  inputs: CreditUtilizationInputs;
  onUpdate: (newInputs: Partial<CreditUtilizationInputs>) => void;
}

export function CreditUtilizationSidebar({ inputs, onUpdate }: CreditUtilizationSidebarProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <div className="w-1.5 h-4 bg-indigo-600 rounded-full" />
          Credit Lines
        </h3>
        <div className="space-y-4">
          <CalculatorInput
            id="totalBalance"
            label="Total Balance Across All Cards ($)"
            value={inputs.totalBalance}
            onChange={(val) => onUpdate({ totalBalance: Number(val) })}
            min={0}
            step={100}
          />
          <CalculatorInput
            id="totalLimit"
            label="Total Combined Credit Limit ($)"
            value={inputs.totalLimit}
            onChange={(val) => onUpdate({ totalLimit: Number(val) })}
            min={1}
            step={500}
          />
        </div>
      </div>
    </div>
  );
}
