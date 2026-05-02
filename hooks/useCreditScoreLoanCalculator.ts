"use client";

import { useState, useCallback, useEffect } from 'react';

export interface CreditScoreLoanInputs {
  loanAmount: number;
  loanTerm: number;
  creditScoreRange: string;
}

export interface CreditScoreLoanResults {
  estimatedAPR: number;
  monthlyPayment: number;
  totalInterest: number;
  approvalOdds: string;
  oddsColor: string;
}

const DEFAULT_INPUTS: CreditScoreLoanInputs = {
  loanAmount: 10000,
  loanTerm: 36,
  creditScoreRange: '720-850',
};

export function useCreditScoreLoanCalculator() {
  const [inputs, setInputs] = useState<CreditScoreLoanInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CreditScoreLoanResults>({
    estimatedAPR: 0,
    monthlyPayment: 0,
    totalInterest: 0,
    approvalOdds: '',
    oddsColor: '',
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: CreditScoreLoanInputs) => {
    let estimatedAPR = 0;
    let approvalOdds = '';
    let oddsColor = '';

    switch (vals.creditScoreRange) {
      case '720-850':
        estimatedAPR = 7.5;
        approvalOdds = 'Excellent - High chance of approval with best rates.';
        oddsColor = 'text-emerald-600';
        break;
      case '690-719':
        estimatedAPR = 13.5;
        approvalOdds = 'Good - Likely approved with competitive rates.';
        oddsColor = 'text-blue-600';
        break;
      case '630-689':
        estimatedAPR = 18.0;
        approvalOdds = 'Fair - May be approved, but expect higher rates.';
        oddsColor = 'text-amber-600';
        break;
      case '300-629':
        estimatedAPR = 29.0;
        approvalOdds = 'Poor - Hard to get approved. Extremely high rates.';
        oddsColor = 'text-red-600';
        break;
      default:
        estimatedAPR = 15.0;
        break;
    }

    if (vals.loanAmount <= 0) {
      setResults({ estimatedAPR, monthlyPayment: 0, totalInterest: 0, approvalOdds, oddsColor });
      return;
    }

    const monthlyRate = estimatedAPR / 100 / 12;
    const monthlyPayment = (vals.loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -vals.loanTerm));
    const totalInterest = (monthlyPayment * vals.loanTerm) - vals.loanAmount;

    setResults({
      estimatedAPR,
      monthlyPayment,
      totalInterest,
      approvalOdds,
      oddsColor,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<CreditScoreLoanInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
