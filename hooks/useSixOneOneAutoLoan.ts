"use client";

import { useState, useCallback, useEffect } from 'react';

export interface SixOneOneAutoLoanInputs {
  carPrice: number;
  downPayment: number;
  tradeInValue: number;
  loanTerm: number;
  carCondition: 'new' | 'used';
}

export interface SixOneOneAutoLoanResults {
  principal: number;
  estimatedAPR: number;
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
}

const DEFAULT_INPUTS: SixOneOneAutoLoanInputs = {
  carPrice: 25000,
  downPayment: 2500,
  tradeInValue: 0,
  loanTerm: 60,
  carCondition: 'used',
};

export function useSixOneOneAutoLoan() {
  const [inputs, setInputs] = useState<SixOneOneAutoLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<SixOneOneAutoLoanResults>({
    principal: 0,
    estimatedAPR: 0,
    monthlyPayment: 0,
    totalInterest: 0,
    totalCost: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: SixOneOneAutoLoanInputs) => {
    // Subprime tiered APRs for ~611 score in early 2026
    const estimatedAPR = vals.carCondition === 'new' ? 12.5 : 18.5;
    
    const principal = Math.max(0, vals.carPrice - vals.downPayment - vals.tradeInValue);

    if (principal <= 0) {
      setResults({
        principal: 0,
        estimatedAPR,
        monthlyPayment: 0,
        totalInterest: 0,
        totalCost: vals.carPrice,
      });
      return;
    }

    const monthlyRate = estimatedAPR / 100 / 12;
    const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -vals.loanTerm));
    const totalInterest = (monthlyPayment * vals.loanTerm) - principal;

    setResults({
      principal,
      estimatedAPR,
      monthlyPayment,
      totalInterest,
      totalCost: vals.carPrice + totalInterest,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<SixOneOneAutoLoanInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
