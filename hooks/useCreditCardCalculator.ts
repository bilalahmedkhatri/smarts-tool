"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CreditCardInputs, CreditCardResults, calculateCreditCardPayoff } from '../lib/credit-card-utils';

const DEFAULT_INPUTS: CreditCardInputs = {
  balance: 5000,
  apr: 19.99,
  monthlyPayment: 250,
};

export function useCreditCardCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<CreditCardInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CreditCardResults>(calculateCreditCardPayoff(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const b = parseFloat(searchParams.get('b') || '') || DEFAULT_INPUTS.balance;
    const r = parseFloat(searchParams.get('r') || '') || DEFAULT_INPUTS.apr;
    const p = parseFloat(searchParams.get('p') || '') || DEFAULT_INPUTS.monthlyPayment;

    const newInputs: CreditCardInputs = {
      balance: b,
      apr: r,
      monthlyPayment: p,
    };

    setInputs(newInputs);
    setResults(calculateCreditCardPayoff(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: CreditCardInputs) => {
    const params = new URLSearchParams();
    params.set('b', newInputs.balance.toString());
    params.set('r', newInputs.apr.toString());
    params.set('p', newInputs.monthlyPayment.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<CreditCardInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateCreditCardPayoff(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
