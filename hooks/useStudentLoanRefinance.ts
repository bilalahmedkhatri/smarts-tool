"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RefinanceInputs, RefinanceResults, calculateRefinance } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: RefinanceInputs = {
  currentBalance: 30000,
  currentRate: 6.8,
  remainingTermMonths: 120,
  newRate: 4.5,
  newTermYears: 10,
};

export function useStudentLoanRefinance() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<RefinanceInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RefinanceResults>(calculateRefinance(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const b = parseFloat(searchParams.get('b') || '') || DEFAULT_INPUTS.currentBalance;
    const cr = parseFloat(searchParams.get('cr') || '') || DEFAULT_INPUTS.currentRate;
    const rm = parseInt(searchParams.get('rm') || '') || DEFAULT_INPUTS.remainingTermMonths;
    const nr = parseFloat(searchParams.get('nr') || '') || DEFAULT_INPUTS.newRate;
    const nt = parseInt(searchParams.get('nt') || '') || DEFAULT_INPUTS.newTermYears;

    const newInputs: RefinanceInputs = {
      currentBalance: b,
      currentRate: cr,
      remainingTermMonths: rm,
      newRate: nr,
      newTermYears: nt,
    };

    setInputs(newInputs);
    setResults(calculateRefinance(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: RefinanceInputs) => {
    const params = new URLSearchParams();
    params.set('b', newInputs.currentBalance.toString());
    params.set('cr', newInputs.currentRate.toString());
    params.set('rm', newInputs.remainingTermMonths.toString());
    params.set('nr', newInputs.newRate.toString());
    params.set('nt', newInputs.newTermYears.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<RefinanceInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateRefinance(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
