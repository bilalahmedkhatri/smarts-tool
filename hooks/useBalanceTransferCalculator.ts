"use client";

import { useState, useCallback, useEffect } from 'react';

export interface BalanceTransferInputs {
  balance: number;
  currentAPR: number;
  monthlyPayment: number;
  transferFeePercent: number;
  promoAPR: number;
  promoMonths: number;
  postPromoAPR: number;
}

export interface BalanceTransferResults {
  savings: number;
  transferFeeAmount: number;
  currentInterestPaid: number;
  newInterestPaid: number;
  currentMonths: number;
  newMonths: number;
}

const DEFAULT_INPUTS: BalanceTransferInputs = {
  balance: 5000,
  currentAPR: 19.99,
  monthlyPayment: 200,
  transferFeePercent: 3,
  promoAPR: 0,
  promoMonths: 18,
  postPromoAPR: 22.99,
};

export function useBalanceTransferCalculator() {
  const [inputs, setInputs] = useState<BalanceTransferInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<BalanceTransferResults>({
    savings: 0,
    transferFeeAmount: 0,
    currentInterestPaid: 0,
    newInterestPaid: 0,
    currentMonths: 0,
    newMonths: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: BalanceTransferInputs) => {
    // Current Card Calculation
    const currentMonthlyRate = vals.currentAPR / 100 / 12;
    let currentInterestPaid = 0;
    let currentMonths = 0;
    let remainingCurrent = vals.balance;

    if (vals.monthlyPayment <= remainingCurrent * currentMonthlyRate) {
      currentMonths = -1; // Never pays off
    } else {
      while (remainingCurrent > 0 && currentMonths < 600) {
        currentMonths++;
        const interest = remainingCurrent * currentMonthlyRate;
        currentInterestPaid += interest;
        remainingCurrent += interest - vals.monthlyPayment;
      }
    }

    // New Card Calculation
    const transferFeeAmount = vals.balance * (vals.transferFeePercent / 100);
    let remainingNew = vals.balance + transferFeeAmount;
    let newInterestPaid = 0;
    let newMonths = 0;
    const postPromoMonthlyRate = vals.postPromoAPR / 100 / 12;
    const promoMonthlyRate = vals.promoAPR / 100 / 12;

    if (vals.monthlyPayment <= remainingNew * promoMonthlyRate) {
      newMonths = -1; // Will never pay off even under promo
    } else {
      while (remainingNew > 0 && newMonths < 600) {
        newMonths++;
        const rate = newMonths <= vals.promoMonths ? promoMonthlyRate : postPromoMonthlyRate;
        const interest = remainingNew * rate;
        
        if (newMonths > vals.promoMonths && vals.monthlyPayment <= remainingNew * rate) {
            newMonths = -1;
            break;
        }

        newInterestPaid += interest;
        remainingNew += interest - vals.monthlyPayment;
      }
    }

    const currentTotalCost = currentMonths === -1 ? Infinity : currentInterestPaid;
    const newTotalCost = newMonths === -1 ? Infinity : newInterestPaid + transferFeeAmount;
    
    let savings = 0;
    if (currentTotalCost !== Infinity && newTotalCost !== Infinity) {
        savings = currentTotalCost - newTotalCost;
    } else if (currentTotalCost === Infinity && newTotalCost !== Infinity) {
        savings = 999999; // Represents huge savings
    }

    setResults({
      savings,
      transferFeeAmount,
      currentInterestPaid,
      newInterestPaid,
      currentMonths,
      newMonths
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<BalanceTransferInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
