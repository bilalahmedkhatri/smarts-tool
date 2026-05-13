"use client";

import { useState, useCallback } from 'react';
import { RefinanceInputsAdvanced, RefinanceResults, calculateRefinanceAdvanced } from '../lib/refinance-utils';

const DEFAULT_INPUTS: RefinanceInputsAdvanced = {
  currentBalance: 0,
  currentRate: 0,
  currentPayment: 0,
  remainingMonths: 0,
  newRate: 0,
  newTermYears: 0,
  refiCosts: 0,
};

export function useRefinanceCalculator() {
  const [inputs, setInputs] = useState<RefinanceInputsAdvanced>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RefinanceResults>(calculateRefinanceAdvanced(DEFAULT_INPUTS));

  const updateInputs = useCallback((updates: Partial<RefinanceInputsAdvanced>) => {
    setInputs(prev => {
      const next = { ...prev, ...updates };
      setResults(calculateRefinanceAdvanced(next));
      return next;
    });
  }, []);

  return {
    inputs,
    results,
    updateInputs,
    isLoaded: true,
  };
}
