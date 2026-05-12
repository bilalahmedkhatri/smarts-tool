"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RetirementInputs, RetirementResults, calculateRetirement } from '../lib/retirement-utils';

const DEFAULT_INPUTS: RetirementInputs = {
  currentAge: 0,
  retirementAge: 0,
  currentSavings: 0,
  monthlyContribution: 0,
  annualReturn: 0,
  inflationRate: 0,
};

export function useRetirementCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<RetirementInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RetirementResults>(calculateRetirement(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };

    const newInputs: RetirementInputs = {
      currentAge: get('ca', DEFAULT_INPUTS.currentAge),
      retirementAge: get('ra', DEFAULT_INPUTS.retirementAge),
      currentSavings: get('s', DEFAULT_INPUTS.currentSavings),
      monthlyContribution: get('c', DEFAULT_INPUTS.monthlyContribution),
      annualReturn: get('r', DEFAULT_INPUTS.annualReturn),
      inflationRate: get('i', DEFAULT_INPUTS.inflationRate),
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
