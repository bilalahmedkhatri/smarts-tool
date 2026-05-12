"use client";

import { useState, useCallback } from 'react';
import { LoanScenario, calculateLoan, compareLoans } from '../lib/loan-utils';

const DEFAULT_A: LoanScenario = {
  id: 'A',
  amount: 0,
  interestRate: 0,
  termYears: 0,
  fees: 0,
};

const DEFAULT_B: LoanScenario = {
  id: 'B',
  amount: 0,
  interestRate: 0,
  termYears: 0,
  fees: 0,
};

export function useLoanComparison() {
  const [loanA, setLoanA] = useState<LoanScenario>(DEFAULT_A);
  const [loanB, setLoanB] = useState<LoanScenario>(DEFAULT_B);

  const updateLoanA = useCallback((updates: Partial<LoanScenario>) => {
    setLoanA(prev => ({ ...prev, ...updates }));
  }, []);

  const updateLoanB = useCallback((updates: Partial<LoanScenario>) => {
    setLoanB(prev => ({ ...prev, ...updates }));
  }, []);

  const resultsA = calculateLoan(loanA);
  const resultsB = calculateLoan(loanB);
  const diff = compareLoans(resultsA, resultsB);

  return {
    loanA,
    loanB,
    resultsA,
    resultsB,
    diff,
    updateLoanA,
    updateLoanB,
    isLoaded: true,
  };
}
