"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AutoLoanInputs, AutoLoanResults, calculateAutoLoan } from '../lib/auto-loan-utils';

const DEFAULT_INPUTS: AutoLoanInputs = {
  vehiclePrice: 0,
  downPayment: 0,
  tradeInValue: 0,
  amountOwedOnTrade: 0,
  interestRate: 0,
  loanTermMonths: 0,
  salesTaxRate: 0,
};

export function useAutoLoanCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<AutoLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<AutoLoanResults>(calculateAutoLoan(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };

    const newInputs: AutoLoanInputs = {
      vehiclePrice: get('p', DEFAULT_INPUTS.vehiclePrice),
      downPayment: get('d', DEFAULT_INPUTS.downPayment),
      tradeInValue: get('tv', DEFAULT_INPUTS.tradeInValue),
      amountOwedOnTrade: get('to', DEFAULT_INPUTS.amountOwedOnTrade),
      interestRate: get('r', DEFAULT_INPUTS.interestRate),
      loanTermMonths: get('t', DEFAULT_INPUTS.loanTermMonths),
      salesTaxRate: get('st', DEFAULT_INPUTS.salesTaxRate),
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
