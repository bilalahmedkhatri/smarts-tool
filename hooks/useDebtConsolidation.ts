"use client";

import { useState, useCallback, useEffect } from 'react';

export interface DebtConsolidationInputs {
  totalDebt: number;
  currentAPR: number;
  currentMonthlyPayment: number;
  newLoanAPR: number;
  newLoanTerm: number;
}

export interface DebtConsolidationResults {
  newMonthlyPayment: number;
  monthlySavings: number;
  totalInterestSaved: number;
  oldTotalInterest: number;
  newTotalInterest: number;
}

const DEFAULT_INPUTS: DebtConsolidationInputs = {
  totalDebt: 25000,
  currentAPR: 18.9,
  currentMonthlyPayment: 850,
  newLoanAPR: 11.5,
  newLoanTerm: 48,
};

export function useDebtConsolidation() {
  const [inputs, setInputs] = useState<DebtConsolidationInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<DebtConsolidationResults>({
    newMonthlyPayment: 0,
    monthlySavings: 0,
    totalInterestSaved: 0,
    oldTotalInterest: 0,
    newTotalInterest: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: DebtConsolidationInputs) => {
    // Current payoff calculation
    const oldMonthlyRate = vals.currentAPR / 100 / 12;
    let oldMonths = 0;
    let oldTotalInterest = 0;

    if (oldMonthlyRate > 0 && vals.currentMonthlyPayment > (vals.totalDebt * oldMonthlyRate)) {
      oldMonths = -Math.log(1 - (vals.totalDebt * oldMonthlyRate) / vals.currentMonthlyPayment) / Math.log(1 + oldMonthlyRate);
      oldTotalInterest = (vals.currentMonthlyPayment * oldMonths) - vals.totalDebt;
    }

    // New loan calculation
    const newMonthlyRate = vals.newLoanAPR / 100 / 12;
    let newMonthlyPayment = 0;
    let newTotalInterest = 0;

    if (newMonthlyRate === 0) {
      newMonthlyPayment = vals.totalDebt / vals.newLoanTerm;
    } else {
      newMonthlyPayment = (vals.totalDebt * newMonthlyRate) / (1 - Math.pow(1 + newMonthlyRate, -vals.newLoanTerm));
      newTotalInterest = (newMonthlyPayment * vals.newLoanTerm) - vals.totalDebt;
    }

    setResults({
      newMonthlyPayment,
      monthlySavings: vals.currentMonthlyPayment - newMonthlyPayment,
      totalInterestSaved: oldTotalInterest - newTotalInterest,
      oldTotalInterest,
      newTotalInterest,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<DebtConsolidationInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
