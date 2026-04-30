"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { StudentLoanInputs, StudentLoanResults, calculateStudentLoanPayment } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: StudentLoanInputs = {
  loanAmount: 30000,
  interestRate: 5.5,
  loanTermYears: 10,
  extraPaymentMonthly: 0,
};

export function useStudentLoanCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<StudentLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<StudentLoanResults>(calculateStudentLoanPayment(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const a = parseFloat(searchParams.get('a') || '') || DEFAULT_INPUTS.loanAmount;
    const r = parseFloat(searchParams.get('r') || '') || DEFAULT_INPUTS.interestRate;
    const t = parseInt(searchParams.get('t') || '') || DEFAULT_INPUTS.loanTermYears;
    const e = parseFloat(searchParams.get('e') || '') || DEFAULT_INPUTS.extraPaymentMonthly;

    const newInputs: StudentLoanInputs = {
      loanAmount: a,
      interestRate: r,
      loanTermYears: t,
      extraPaymentMonthly: e,
    };

    setInputs(newInputs);
    setResults(calculateStudentLoanPayment(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: StudentLoanInputs) => {
    const params = new URLSearchParams();
    params.set('a', newInputs.loanAmount.toString());
    params.set('r', newInputs.interestRate.toString());
    params.set('t', newInputs.loanTermYears.toString());
    params.set('e', newInputs.extraPaymentMonthly.toString());
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<StudentLoanInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateStudentLoanPayment(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
