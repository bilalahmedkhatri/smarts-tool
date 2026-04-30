"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RetirementInputs, RetirementResults, calculateRetirement } from '../lib/retirement-utils';

const DEFAULT_INPUTS: RetirementInputs = {
  currentAge: 30,
  retirementAge: 65,
  currentSavings: 50000,
  monthlyContribution: 1000,
  annualReturn: 7,
  inflationRate: 2.5,
};

export function useRetirementCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<RetirementInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RetirementResults>(calculateRetirement(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const ca = parseInt(searchParams.get('ca') || '') || DEFAULT_INPUTS.currentAge;
    const ra = parseInt(searchParams.get('ra') || '') || DEFAULT_INPUTS.retirementAge;
    const s = parseFloat(searchParams.get('s') || '') || DEFAULT_INPUTS.currentSavings;
    const c = parseFloat(searchParams.get('c') || '') || DEFAULT_INPUTS.monthlyContribution;
    const r = parseFloat(searchParams.get('r') || '') || DEFAULT_INPUTS.annualReturn;
    const i = parseFloat(searchParams.get('i') || '') || DEFAULT_INPUTS.inflationRate;

    const newInputs: RetirementInputs = {
      currentAge: ca,
      retirementAge: ra,
      currentSavings: s,
      monthlyContribution: c,
      annualReturn: r,
      inflationRate: i,
    };

    setInputs(newInputs);
    setResults(calculateRetirement(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: RetirementInputs) => {
    const params = new URLSearchParams();
    params.set('ca', newInputs.currentAge.toString());
    params.set('ra', newInputs.retirementAge.toString());
    params.set('s', newInputs.currentSavings.toString());
    params.set('c', newInputs.monthlyContribution.toString());
    params.set('r', newInputs.annualReturn.toString());
    params.set('i', newInputs.inflationRate.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<RetirementInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateRetirement(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
