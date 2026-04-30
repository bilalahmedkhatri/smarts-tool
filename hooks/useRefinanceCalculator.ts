"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { RefinanceInputsAdvanced, RefinanceResults, calculateRefinanceAdvanced } from '../lib/refinance-utils';

const DEFAULT_INPUTS: RefinanceInputsAdvanced = {
  currentBalance: 300000,
  currentRate: 7.0,
  currentPayment: 2100,
  remainingMonths: 300,
  newRate: 5.5,
  newTermYears: 30,
  refiCosts: 6000,
};

export function useRefinanceCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<RefinanceInputsAdvanced>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RefinanceResults>(calculateRefinanceAdvanced(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const b = parseFloat(searchParams.get('b') || '') || DEFAULT_INPUTS.currentBalance;
    const cr = parseFloat(searchParams.get('cr') || '') || DEFAULT_INPUTS.currentRate;
    const cp = parseFloat(searchParams.get('cp') || '') || DEFAULT_INPUTS.currentPayment;
    const rm = parseInt(searchParams.get('rm') || '') || DEFAULT_INPUTS.remainingMonths;
    const nr = parseFloat(searchParams.get('nr') || '') || DEFAULT_INPUTS.newRate;
    const nt = parseInt(searchParams.get('nt') || '') || DEFAULT_INPUTS.newTermYears;
    const rc = parseFloat(searchParams.get('rc') || '') || DEFAULT_INPUTS.refiCosts;

    const newInputs: RefinanceInputsAdvanced = {
      currentBalance: b,
      currentRate: cr,
      currentPayment: cp,
      remainingMonths: rm,
      newRate: nr,
      newTermYears: nt,
      refiCosts: rc,
    };

    setInputs(newInputs);
    setResults(calculateRefinanceAdvanced(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: RefinanceInputsAdvanced) => {
    const params = new URLSearchParams();
    params.set('b', newInputs.currentBalance.toString());
    params.set('cr', newInputs.currentRate.toString());
    params.set('cp', newInputs.currentPayment.toString());
    params.set('rm', newInputs.remainingMonths.toString());
    params.set('nr', newInputs.newRate.toString());
    params.set('nt', newInputs.newTermYears.toString());
    params.set('rc', newInputs.refiCosts.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<RefinanceInputsAdvanced>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateRefinanceAdvanced(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
