"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { DTIInputs } from '@/hooks/useDebtToIncomeCalculator';
import { DollarSign, Home, Car, CreditCard, GraduationCap, MoreHorizontal, PlusCircle } from 'lucide-react';

interface DTISidebarProps {
  inputs: DTIInputs;
  onUpdate: (newInputs: Partial<DTIInputs>) => void;
}

export function DTISidebar({ inputs, onUpdate }: DTISidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Monthly Income</h2>
        <p className="text-xs text-slate-500 font-medium">Your gross monthly earnings</p>
      </div>

      <CalculatorInput
        label="Gross Monthly Income"
        value={inputs.grossIncome}
        onChange={(v) => onUpdate({ grossIncome: v })}
        icon={<DollarSign className="w-4 h-4" />}
        suffix="$"
        min={0}
      />

      <div className="pt-4 border-t border-slate-100 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-1">Current Monthly Debts</h2>
          <p className="text-xs text-slate-500 font-medium">Your existing obligations</p>
        </div>

        <CalculatorInput
          label="Rent / Mortgage"
          value={inputs.rentMortgage}
          onChange={(v) => onUpdate({ rentMortgage: v })}
          icon={<Home className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Auto Loans"
          value={inputs.autoLoans}
          onChange={(v) => onUpdate({ autoLoans: v })}
          icon={<Car className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
        <CalculatorInput
          label="Credit Cards"
          value={inputs.creditCards}
          onChange={(v) => onUpdate({ creditCards: v })}
          icon={<CreditCard className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
        <CalculatorInput
          label="Student Loans"
          value={inputs.studentLoans}
          onChange={(v) => onUpdate({ studentLoans: v })}
          icon={<GraduationCap className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
        <CalculatorInput
          label="Other Debt"
          value={inputs.otherDebt}
          onChange={(v) => onUpdate({ otherDebt: v })}
          icon={<MoreHorizontal className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
      </div>

      <div className="pt-4 border-t border-slate-100 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-1">Scenario Planning</h2>
          <p className="text-xs text-slate-500 font-medium">Add a proposed new loan payment</p>
        </div>

        <CalculatorInput
          label="New Loan Payment"
          value={inputs.proposedNewDebt}
          onChange={(v) => onUpdate({ proposedNewDebt: v })}
          icon={<PlusCircle className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-700 leading-relaxed font-medium">
          <strong>Target:</strong> Most lenders prefer a DTI ratio below 43%. A ratio under 36% is considered excellent and gives you the best borrowing terms.
        </p>
      </div>
    </aside>
  );
}
