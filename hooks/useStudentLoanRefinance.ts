"use client";

import { useState, useCallback } from 'react';
import { RefinanceInputs, RefinanceResults, calculateRefinance } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: RefinanceInputs = {
  currentBalance: 0,
  currentRate: 0,
  remainingTermMonths: 0,
  newRate: 0,
  newTermYears: 0,
};

export function useStudentLoanRefinance() {
  const [inputs, setInputs] = useState<RefinanceInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RefinanceResults>(calculateRefinance(DEFAULT_INPUTS));

  const updateInputs = useCallback((updates: Partial<RefinanceInputs>) => {
    setInputs(prev => {
      const next = { ...prev, ...updates };
      setResults(calculateRefinance(next));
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
