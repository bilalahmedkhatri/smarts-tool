"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ForgivenessInputs, ForgivenessResults, calculateForgiveness } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: ForgivenessInputs = {
  loanBalance: 30000,
  interestRate: 5.5,
  annualIncome: 50000,
  familySize: 1,
  state: 'conus',
  plan: 'SAVE',
};

export function useStudentLoanForgiveness() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<ForgivenessInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<ForgivenessResults>(calculateForgiveness(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const b = parseFloat(searchParams.get('b') || '') || DEFAULT_INPUTS.loanBalance;
    const r = parseFloat(searchParams.get('r') || '') || DEFAULT_INPUTS.interestRate;
    const i = parseFloat(searchParams.get('i') || '') || DEFAULT_INPUTS.annualIncome;
    const f = parseInt(searchParams.get('f') || '') || DEFAULT_INPUTS.familySize;
    const s = (searchParams.get('s') as any) || DEFAULT_INPUTS.state;
    const p = (searchParams.get('p') as any) || DEFAULT_INPUTS.plan;

    const newInputs: ForgivenessInputs = {
      loanBalance: b,
      interestRate: r,
      annualIncome: i,
      familySize: f,
      state: s,
      plan: p,
    };

    setInputs(newInputs);
    setResults(calculateForgiveness(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: ForgivenessInputs) => {
    const params = new URLSearchParams();
    params.set('b', newInputs.loanBalance.toString());
    params.set('r', newInputs.interestRate.toString());
    params.set('i', newInputs.annualIncome.toString());
    params.set('f', newInputs.familySize.toString());
    params.set('s', newInputs.state);
    params.set('p', newInputs.plan);
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<ForgivenessInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateForgiveness(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
