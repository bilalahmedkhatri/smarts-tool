"use client";

import CalculatorInput from '@/components/common/CalculatorInput';
import { SixOneOneAutoLoanInputs } from '@/hooks/useSixOneOneAutoLoan';
import { Car, DollarSign, ArrowRightLeft, Calendar } from 'lucide-react';

interface SixOneOneAutoLoanSidebarProps {
  inputs: SixOneOneAutoLoanInputs;
  onUpdate: (newInputs: Partial<SixOneOneAutoLoanInputs>) => void;
}

export function SixOneOneAutoLoanSidebar({ inputs, onUpdate }: SixOneOneAutoLoanSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Vehicle Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter price, down payment, and trade-in value</p>
      </div>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Vehicle Condition
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onUpdate({ carCondition: 'new' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${inputs.carCondition === 'new'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              New (12.5% APR)
            </button>
            <button
              onClick={() => onUpdate({ carCondition: 'used' })}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all ${inputs.carCondition === 'used'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              Used (18.5% APR)
            </button>
          </div>
        </div>

        <CalculatorInput
          label="Vehicle Price"
          value={inputs.carPrice}
          onChange={(v) => onUpdate({ carPrice: v })}
          icon={<Car className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Down Payment"
          value={inputs.downPayment}
          onChange={(v) => onUpdate({ downPayment: v })}
          icon={<DollarSign className="w-4 h-4" />}
          suffix="$"
          min={0}
        />
        <CalculatorInput
          label="Trade-In Value"
          value={inputs.tradeInValue}
          onChange={(v) => onUpdate({ tradeInValue: v })}
          icon={<ArrowRightLeft className="w-4 h-4" />}
          suffix="$"
          min={0}
        />

        <CalculatorInput
          label="Loan Term"
          value={inputs.loanTerm}
          onChange={(v) => onUpdate({ loanTerm: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="mo"
          min={12}
          max={96}
        />
      </div>

      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
        <p className="text-xs text-yellow-700 leading-relaxed font-medium">
          <strong>Subprime Note:</strong> With a 611 credit score, rates range from 12-18% APR. Consistent payments can help you reach prime tier (661+) for lower rates later.
        </p>
      </div>
    </aside>
  );
}
