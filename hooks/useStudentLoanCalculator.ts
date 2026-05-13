"use client";

import { useState, useCallback } from 'react';
import { StudentLoanInputs, StudentLoanResults, calculateStudentLoanPayment } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: StudentLoanInputs = {
  loanAmount: 0,
  interestRate: 0,
  loanTermYears: 0,
  extraPaymentMonthly: 0,
};

export function useStudentLoanCalculator() {
  const [inputs, setInputs] = useState<StudentLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<StudentLoanResults>(calculateStudentLoanPayment(DEFAULT_INPUTS));

  const updateInputs = useCallback((updates: Partial<StudentLoanInputs>) => {
    setInputs(prev => {
      const next = { ...prev, ...updates };
      setResults(calculateStudentLoanPayment(next));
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
