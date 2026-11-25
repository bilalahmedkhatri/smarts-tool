"use client";

import React, { useState, useMemo } from 'react';
import { StateTaxInfo } from '@/lib/data/us-states-tax-2026';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';
import { ShieldCheck, CheckCircle2, TrendingUp, DollarSign, Percent, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface StatePaycheckInteractiveProps {
  stateInfo: StateTaxInfo;
}

export default function StatePaycheckInteractive({ stateInfo }: StatePaycheckInteractiveProps) {
  const [annualSalary, setAnnualSalary] = useState<number>(75000);
  const [payFrequency, setPayFrequency] = useState<number>(26); // Bi-weekly
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single');

  const calculations = useMemo(() => {
    const salary = Math.max(0, annualSalary);
    const standardDeduction = filingStatus === 'single' ? 14600 : 29200;
    const federalTaxable = Math.max(0, salary - standardDeduction);

    // Federal Tax Calculation (2026 standard brackets)
    let federalTax = 0;
    if (filingStatus === 'single') {
      if (federalTaxable > 100525) federalTax = 16290 + (federalTaxable - 100525) * 0.24;
      else if (federalTaxable > 47150) federalTax = 5147 + (federalTaxable - 47150) * 0.22;
      else if (federalTaxable > 11600) federalTax = 1160 + (federalTaxable - 11600) * 0.12;
      else federalTax = federalTaxable * 0.10;
    } else {
      if (federalTaxable > 201050) federalTax = 32580 + (federalTaxable - 201050) * 0.24;
      else if (federalTaxable > 94300) federalTax = 10294 + (federalTaxable - 94300) * 0.22;
      else if (federalTaxable > 23200) federalTax = 2320 + (federalTaxable - 23200) * 0.12;
      else federalTax = federalTaxable * 0.10;
    }

    // FICA
    const SS_LIMIT = 168600;
    const socialSecurityTax = Math.min(salary, SS_LIMIT) * 0.062;
    const medicareTax = salary * 0.0145;
    const ficaTax = socialSecurityTax + medicareTax;

    // State Tax
    let stateTax = 0;
    if (stateInfo.hasIncomeTax) {
      const stateDeduction = filingStatus === 'single'
        ? stateInfo.standardDeductionSingle
        : stateInfo.standardDeductionSingle * 2;
      const stateTaxable = Math.max(0, salary - stateDeduction);
      stateTax = stateTaxable * stateInfo.estimatedEffectiveRate;
    }

    const totalAnnualTaxes = federalTax + ficaTax + stateTax;
    const netAnnualIncome = Math.max(0, salary - totalAnnualTaxes);
    const freq = payFrequency || 26;

    // Benchmark comparison against a 0% tax state (e.g. Texas/Florida)
    const zeroTaxNetAnnual = Math.max(0, salary - (federalTax + ficaTax));
    const stateTaxSavings = stateInfo.hasIncomeTax ? 0 : federalTaxable * 0.045; // average savings in 0% state

    return {
      grossPerPaycheck: salary / freq,
      federalPerPaycheck: federalTax / freq,
      ficaPerPaycheck: ficaTax / freq,
      statePerPaycheck: stateTax / freq,
      netPerPaycheck: netAnnualIncome / freq,
      netAnnualIncome,
      totalAnnualTaxes,
      effectiveTaxRate: salary > 0 ? (totalAnnualTaxes / salary) * 100 : 0,
      stateEffectiveRate: salary > 0 ? (stateTax / salary) * 100 : 0,
      zeroTaxDifference: stateInfo.hasIncomeTax ? zeroTaxNetAnnual - netAnnualIncome : stateTaxSavings,
    };
  }, [annualSalary, payFrequency, filingStatus, stateInfo]);

  return (
    <div className="space-y-8">
      {/* Inputs and Primary Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6">
          <h2 className="text-xl font-black text-slate-900 flex items-center justify-between">
            <span>{stateInfo.name} Paycheck Inputs</span>
            <span className="text-xs px-2.5 py-1 bg-blue-50 text-blue-700 font-bold rounded-lg">2026</span>
          </h2>

          <div className="space-y-4">
            <CalculatorInput
              label="Gross Annual Salary ($)"
              value={annualSalary}
              onChange={(val) => setAnnualSalary(Number(val))}
              min={0}
              step={1000}
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Filing Status
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFilingStatus('single')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                    filingStatus === 'single'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Single Filer
                </button>
                <button
                  type="button"
                  onClick={() => setFilingStatus('married')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                    filingStatus === 'married'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Married Filing Jointly
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Pay Frequency
              </label>
              <select
                value={payFrequency}
                onChange={(e) => setPayFrequency(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={52}>Weekly (52 paychecks/yr)</option>
                <option value={26}>Bi-Weekly (26 paychecks/yr)</option>
                <option value={24}>Semi-Monthly (24 paychecks/yr)</option>
                <option value={12}>Monthly (12 paychecks/yr)</option>
              </select>
            </div>
          </div>

          {/* State Tax Rule Highlight Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>{stateInfo.name} Tax Profile</span>
            </div>
            <p>
              <strong>Tax Structure:</strong> {stateInfo.taxType} (Top Rate: {stateInfo.topRate})
            </p>
            <p>
              <strong>State Minimum Wage:</strong> {stateInfo.minimumWage}
            </p>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResultCard
              label={`${stateInfo.abbr} Net Pay Per Check`}
              value={`$${calculations.netPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              highlight
            />
            <ResultCard
              label="Annual Take-Home Pay"
              value={`$${calculations.netAnnualIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            />
          </div>

          {/* Paycheck Deductions Breakdown Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-lg font-black text-slate-900">
              Per-Paycheck Withholding Breakdown ({stateInfo.name})
            </h3>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="py-2.5 flex justify-between items-center font-bold text-slate-900">
                <span>Gross Income per Paycheck</span>
                <span>${calculations.grossPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="py-2.5 flex justify-between items-center text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Federal Withholding
                </span>
                <span className="font-semibold text-rose-600">
                  -${calculations.federalPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="py-2.5 flex justify-between items-center text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  FICA (Social Security &amp; Medicare)
                </span>
                <span className="font-semibold text-amber-600">
                  -${calculations.ficaPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="py-2.5 flex justify-between items-center text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${stateInfo.hasIncomeTax ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
                  {stateInfo.name} State Income Tax
                </span>
                {stateInfo.hasIncomeTax ? (
                  <span className="font-semibold text-indigo-600">
                    -${calculations.statePerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                ) : (
                  <span className="font-bold text-emerald-600">$0.00 (0% State Tax!)</span>
                )}
              </div>
              <div className="pt-3 flex justify-between items-center font-black text-base text-blue-700 bg-blue-50/50 -mx-6 px-6 py-3 rounded-xl mt-2">
                <span>Estimated Net Take-Home Pay</span>
                <span>${calculations.netPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          {/* State Advantage Card */}
          {!stateInfo.hasIncomeTax ? (
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
              <span className="font-black block text-sm mb-1 text-emerald-950">
                🎉 0% State Income Tax Advantage in {stateInfo.name}
              </span>
              Because {stateInfo.name} does not levy personal state income tax, you keep approximately{' '}
              <strong>${Math.round(calculations.zeroTaxDifference).toLocaleString()}/year more</strong> in take-home pay on this salary compared to workers living in states with average 4.5% income tax rates.
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
              <span className="font-bold block text-sm mb-1 text-slate-900">
                Comparison: {stateInfo.name} vs Zero-Tax States
              </span>
              In a 0% tax state (like Texas or Florida), your annual take-home pay on a ${annualSalary.toLocaleString()} salary would be approximately{' '}
              <strong>${Math.round(calculations.zeroTaxDifference).toLocaleString()} higher</strong> each year.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
