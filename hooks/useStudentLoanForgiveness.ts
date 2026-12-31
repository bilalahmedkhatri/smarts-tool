"use client";

import { useState, useCallback } from 'react';
import { ForgivenessInputs, calculateForgiveness } from '../lib/student-loan-utils';

const DEFAULT_INPUTS: ForgivenessInputs = {
  loanBalance: 0, interestRate: 0, monthlyPayment: 0,
  qualifyingPayments: 0, plan: 'PSLF', confirmed: false,
};

export function useStudentLoanForgiveness() {
  const [inputs, setInputs] = useState<ForgivenessInputs>(DEFAULT_INPUTS);
  const updateInputs = useCallback((updates: Partial<ForgivenessInputs>) => {
    setInputs(prev => ({ ...prev, ...updates,
      confirmed: updates.confirmed ?? false,
    }));
  }, []);
  return { inputs, results: calculateForgiveness(inputs), updateInputs, isLoaded: true };
}
