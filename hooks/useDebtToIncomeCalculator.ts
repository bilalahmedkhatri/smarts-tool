"use client";

import { useState, useCallback, useEffect } from 'react';

export interface DTIInputs {
  grossIncome: number;
  rentMortgage: number;
  autoLoans: number;
  creditCards: number;
  studentLoans: number;
  otherDebt: number;
  proposedNewDebt: number;
}

export interface DTIResults {
  totalCurrentDebt: number;
  totalFutureDebt: number;
  currentDTI: number;
  futureDTI: number;
  currentStatus: { text: string; color: string };
  futureStatus: { text: string; color: string };
  maxDebt43: number;
  remainingBorrowingPower: number;
}

const DEFAULT_INPUTS: DTIInputs = {
  grossIncome: 6000,
  rentMortgage: 1500,
  autoLoans: 400,
  creditCards: 200,
  studentLoans: 300,
  otherDebt: 0,
  proposedNewDebt: 0,
};

export function useDebtToIncomeCalculator() {
  const [inputs, setInputs] = useState<DTIInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<DTIResults>({
    totalCurrentDebt: 0,
    totalFutureDebt: 0,
    currentDTI: 0,
    futureDTI: 0,
    currentStatus: { text: '', color: '' },
    futureStatus: { text: '', color: '' },
    maxDebt43: 0,
    remainingBorrowingPower: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: DTIInputs) => {
    const totalCurrentDebt = vals.rentMortgage + vals.autoLoans + vals.creditCards + vals.studentLoans + vals.otherDebt;
    const totalFutureDebt = totalCurrentDebt + vals.proposedNewDebt;

    let currentDTI = 0;
    let futureDTI = 0;
    let maxDebt43 = 0;
    let remainingBorrowingPower = 0;

    if (vals.grossIncome > 0) {
      currentDTI = (totalCurrentDebt / vals.grossIncome) * 100;
      futureDTI = (totalFutureDebt / vals.grossIncome) * 100;
      maxDebt43 = vals.grossIncome * 0.43;
      remainingBorrowingPower = Math.max(0, maxDebt43 - totalCurrentDebt);
    }

    const getStatus = (dti: number) => {
      if (dti <= 36) return { text: 'Good', color: 'text-emerald-600' };
      if (dti <= 43) return { text: 'Fair (Borderline)', color: 'text-amber-600' };
      if (dti <= 50) return { text: 'High Risk', color: 'text-orange-600' };
      return { text: 'Very High Risk', color: 'text-red-600' };
    };

    setResults({
      totalCurrentDebt,
      totalFutureDebt,
      currentDTI,
      futureDTI,
      currentStatus: getStatus(currentDTI),
      futureStatus: getStatus(futureDTI),
      maxDebt43,
      remainingBorrowingPower,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<DTIInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
