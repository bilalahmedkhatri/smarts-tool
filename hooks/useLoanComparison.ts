"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { LoanScenario, calculateLoan, compareLoans } from '../lib/loan-utils';

const DEFAULT_A: LoanScenario = {
  id: 'A',
  amount: 300000,
  interestRate: 6.5,
  termYears: 30,
  fees: 0,
};

const DEFAULT_B: LoanScenario = {
  id: 'B',
  amount: 300000,
  interestRate: 7.0,
  termYears: 30,
  fees: 0,
};

export function useLoanComparison() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [loanA, setLoanA] = useState<LoanScenario>(DEFAULT_A);
  const [loanB, setLoanB] = useState<LoanScenario>(DEFAULT_B);

  useEffect(() => {
    // Parse URL params
    const parse = (key: string, def: number) => parseFloat(searchParams.get(key) || '') || def;
    
    setLoanA({
      id: 'A',
      amount: parse('a1', DEFAULT_A.amount),
      interestRate: parse('r1', DEFAULT_A.interestRate),
      termYears: parse('t1', DEFAULT_A.termYears),
      fees: parse('f1', DEFAULT_A.fees),
    });

    setLoanB({
      id: 'B',
      amount: parse('a2', DEFAULT_B.amount),
      interestRate: parse('r2', DEFAULT_B.interestRate),
      termYears: parse('t2', DEFAULT_B.termYears),
      fees: parse('f2', DEFAULT_B.fees),
    });

    setIsLoaded(true);
  }, [searchParams]);

  const updateParams = useCallback((a: LoanScenario, b: LoanScenario) => {
    const params = new URLSearchParams();
    params.set('a1', a.amount.toString());
    params.set('r1', a.interestRate.toString());
    params.set('t1', a.termYears.toString());
    params.set('f1', a.fees.toString());
    params.set('a2', b.amount.toString());
    params.set('r2', b.interestRate.toString());
    params.set('t2', b.termYears.toString());
    params.set('f2', b.fees.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateLoanA = (updates: Partial<LoanScenario>) => {
    const next = { ...loanA, ...updates };
    setLoanA(next);
    updateParams(next, loanB);
  };

  const updateLoanB = (updates: Partial<LoanScenario>) => {
    const next = { ...loanB, ...updates };
    setLoanB(next);
    updateParams(loanA, next);
  };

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
    isLoaded,
  };
}
