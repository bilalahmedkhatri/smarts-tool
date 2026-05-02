"use client";

import { useState, useCallback, useEffect } from 'react';

export interface PersonalLoanInputs {
  loanAmount: number;
  interestRate: number;
  loanTerm: number;
}

export interface PersonalLoanResults {
  monthlyPayment: number;
  totalInterest: number;
  totalPaid: number;
}

const DEFAULT_INPUTS: PersonalLoanInputs = {
  loanAmount: 10000,
  interestRate: 12.5,
  loanTerm: 36,
};

export function usePersonalLoanCalculator() {
  const [inputs, setInputs] = useState<PersonalLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<PersonalLoanResults>({
    monthlyPayment: 0,
    totalInterest: 0,
    totalPaid: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: PersonalLoanInputs) => {
    if (vals.loanAmount <= 0) {
      setResults({ monthlyPayment: 0, totalInterest: 0, totalPaid: 0 });
      return;
    }

    const monthlyRate = vals.interestRate / 100 / 12;
    let monthlyPayment = 0;
    let totalInterest = 0;

    if (monthlyRate === 0) {
      monthlyPayment = vals.loanAmount / vals.loanTerm;
      totalInterest = 0;
    } else {
      monthlyPayment = (vals.loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -vals.loanTerm));
      totalInterest = (monthlyPayment * vals.loanTerm) - vals.loanAmount;
    }

    setResults({
      monthlyPayment,
      totalInterest,
      totalPaid: vals.loanAmount + totalInterest,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<PersonalLoanInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
