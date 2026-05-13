"use client";

import { useState, useCallback } from 'react';
import { ForgivenessInputs, ForgivenessResults, calculateForgiveness } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: ForgivenessInputs = {
  loanBalance: 0,
  interestRate: 0,
  annualIncome: 0,
  familySize: 0,
  state: 'conus',
  plan: 'SAVE',
};

export function useStudentLoanForgiveness() {
  const [inputs, setInputs] = useState<ForgivenessInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<ForgivenessResults>(calculateForgiveness(DEFAULT_INPUTS));

  const updateInputs = useCallback((updates: Partial<ForgivenessInputs>) => {
    setInputs(prev => {
      const next = { ...prev, ...updates };
      setResults(calculateForgiveness(next));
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
