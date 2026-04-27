"use client";

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Copy, Home, Percent, Calendar, DollarSign, Shield, Building } from 'lucide-react';
import CalculatorInput from '@/components/common/CalculatorInput';

interface CalculatorSidebarProps {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  interestRate: number;
  loanTerm: number;
  propertyTaxYearly: number;
  homeInsuranceYearly: number;
  hoaFeesMonthly: number;
  errors: Record<string, string>;
  onHomePriceChange: (val: number) => void;
  onDownPaymentAmountChange: (val: number) => void;
  onDownPaymentPercentChange: (val: number) => void;
  onInterestRateChange: (val: number) => void;
  onLoanTermChange: (val: number) => void;
  onPropertyTaxChange: (val: number) => void;
  onHomeInsuranceChange: (val: number) => void;
  onHoaFeesChange: (val: number) => void;
  onReset: () => void;
}

export default function CalculatorSidebar({
  homePrice,
  downPaymentAmount,
  downPaymentPercent,
  interestRate,
  loanTerm,
  propertyTaxYearly,
  homeInsuranceYearly,
  hoaFeesMonthly,
  errors,
  onHomePriceChange,
  onDownPaymentAmountChange,
  onDownPaymentPercentChange,
  onInterestRateChange,
  onLoanTermChange,
  onPropertyTaxChange,
  onHomeInsuranceChange,
  onHoaFeesChange,
  onReset,
}: CalculatorSidebarProps) {
  const [showAdvanced, setShowAdvanced] = useState(true);

  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">

      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Loan Parameters</h2>
        <p className="text-xs text-slate-500 font-medium">Adjust values to estimate your payments</p>
      </div>

      <div className="space-y-5">
        <CalculatorInput
          label="Home Price"
          id="homePrice"
          value={homePrice || ''}
          onChange={onHomePriceChange}
          icon={<Home className="w-4 h-4" />}
          suffix="$"
          error={errors.homePrice}
        />

        <div className="grid grid-cols-2 gap-4">
          <CalculatorInput
            label="Down Payment"
            value={downPaymentAmount === 0 && downPaymentPercent === 0 ? '' : downPaymentAmount}
            onChange={onDownPaymentAmountChange}
            icon={<DollarSign className="w-4 h-4" />}
            error={errors.downPayment}
          />
          <CalculatorInput
            label="Percent"
            value={downPaymentPercent === 0 && downPaymentAmount === 0 ? '' : downPaymentPercent}
            onChange={onDownPaymentPercentChange}
            icon={<Percent className="w-4 h-4" />}
            error={errors.downPaymentPercent}
          />
        </div>

        <CalculatorInput
          label="Interest Rate"
          id="interestRate"
          step="0.01"
          value={interestRate || ''}
          onChange={onInterestRateChange}
          icon={<Percent className="w-4 h-4" />}
          suffix="%"
          error={errors.interestRate}
        />

        <CalculatorInput
          label="Loan Term"
          id="loanTerm"
          value={loanTerm || ''}
          onChange={onLoanTermChange}
          icon={<Calendar className="w-4 h-4" />}
          suffix="yrs"
          error={errors.loanTerm}
        />

        <hr className="border-slate-200 my-5" />

        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center text-[10px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest w-full justify-between"
        >
          {showAdvanced ? 'Hide Additional Costs' : 'Include Taxes & Insurance'}
          {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showAdvanced && (
          <div className="space-y-4 pt-2 animate-in slide-in-from-top-2 fade-in duration-300">
            <div className="grid grid-cols-2 gap-4">
              <CalculatorInput
                label="Prop. Tax (Yr)"
                value={propertyTaxYearly}
                onChange={onPropertyTaxChange}
                icon={<Shield className="w-4 h-4" />}
                suffix="$"
                error={errors.propertyTaxYearly}
              />
              <CalculatorInput
                label="Home Ins."
                value={homeInsuranceYearly}
                onChange={onHomeInsuranceChange}
                icon={<Shield className="w-4 h-4" />}
                suffix="$"
                error={errors.homeInsuranceYearly}
              />
            </div>
            <CalculatorInput
              label="HOA Fees (Monthly)"
              value={hoaFeesMonthly === 0 ? '' : hoaFeesMonthly}
              onChange={onHoaFeesChange}
              icon={<Building className="w-4 h-4" />}
              suffix="$"
              error={errors.hoaFeesMonthly}
            />
          </div>
        )}
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 h-10 border-2 border-slate-100 rounded-xl text-[10px] font-black text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all uppercase tracking-widest"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
          }}
          className="flex-1 flex items-center justify-center gap-2 h-10 border-2 border-slate-100 rounded-xl text-[10px] font-black text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all uppercase tracking-widest"
        >
          <Copy className="w-3.5 h-3.5" />
          Share
        </button>
      </div>

      <div className="mt-auto p-4 bg-slate-50 rounded-lg border border-slate-200">
        <p className="text-xs text-slate-500 leading-relaxed italic">
          *Calculations based on standard amortization schedules. For informational purposes only.
        </p>
      </div>
    </aside>
  );
}
