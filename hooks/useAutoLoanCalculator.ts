"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AutoLoanInputs, AutoLoanResults, calculateAutoLoan } from '../lib/auto-loan-utils';

const DEFAULT_INPUTS: AutoLoanInputs = {
  vehiclePrice: 35000,
  downPayment: 5000,
  tradeInValue: 0,
  amountOwedOnTrade: 0,
  interestRate: 6.5,
  loanTermMonths: 60,
  salesTaxRate: 7,
};

export function useAutoLoanCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<AutoLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<AutoLoanResults>(calculateAutoLoan(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const p = parseFloat(searchParams.get('p') || '') || DEFAULT_INPUTS.vehiclePrice;
    const d = parseFloat(searchParams.get('d') || '') || DEFAULT_INPUTS.downPayment;
    const tv = parseFloat(searchParams.get('tv') || '') || DEFAULT_INPUTS.tradeInValue;
    const to = parseFloat(searchParams.get('to') || '') || DEFAULT_INPUTS.amountOwedOnTrade;
    const r = parseFloat(searchParams.get('r') || '') || DEFAULT_INPUTS.interestRate;
    const t = parseInt(searchParams.get('t') || '') || DEFAULT_INPUTS.loanTermMonths;
    const st = parseFloat(searchParams.get('st') || '') || DEFAULT_INPUTS.salesTaxRate;

    const newInputs: AutoLoanInputs = {
      vehiclePrice: p,
      downPayment: d,
      tradeInValue: tv,
      amountOwedOnTrade: to,
      interestRate: r,
      loanTermMonths: t,
      salesTaxRate: st,
    };

    setInputs(newInputs);
    setResults(calculateAutoLoan(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: AutoLoanInputs) => {
    const params = new URLSearchParams();
    params.set('p', newInputs.vehiclePrice.toString());
    params.set('d', newInputs.downPayment.toString());
    params.set('tv', newInputs.tradeInValue.toString());
    params.set('to', newInputs.amountOwedOnTrade.toString());
    params.set('r', newInputs.interestRate.toString());
    params.set('t', newInputs.loanTermMonths.toString());
    params.set('st', newInputs.salesTaxRate.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<AutoLoanInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateAutoLoan(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
