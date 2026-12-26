"use client";

import { useState, useCallback, useEffect } from 'react';
import { defaultRetirementYear, type RetirementYear } from '@/lib/tax/retirement-limits';

export interface RothIraInputs {
  taxYear: RetirementYear;
  currentAge: number;
  retirementAge: number;
  currentBalance: number;
  annualContribution: number;
  annualReturn: number;
}

export interface RothIraResults {
  balance: number;
  totalContributions: number;
  totalGrowth: number;
  years: number;
}

const DEFAULT_INPUTS: RothIraInputs = {
  taxYear: 2026,
  currentAge: 0,
  retirementAge: 0,
  currentBalance: 0,
  annualContribution: 0,
  annualReturn: 0,
};

export function useRothIraCalculator() {
  const [inputs, setInputs] = useState<RothIraInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RothIraResults>({
    balance: 0,
    totalContributions: 0,
    totalGrowth: 0,
    years: 0,
  });
  const [isLoaded, setIsLoaded] = useState(true);
  useEffect(() => { setInputs(prev => ({ ...prev, taxYear: defaultRetirementYear() })); }, []);

  const calculate = useCallback((vals: RothIraInputs) => {
    const years = Math.max(0, vals.retirementAge - vals.currentAge);
    const monthsToInvest = years * 12;
    const monthlyRate = vals.annualReturn / 100 / 12;
    const monthlyContribution = vals.annualContribution / 12;

    let balance = vals.currentBalance;
    let totalContributions = vals.currentBalance;

    if (monthsToInvest > 0) {
      if (monthlyRate === 0) {
        balance += monthlyContribution * monthsToInvest;
        totalContributions += monthlyContribution * monthsToInvest;
      } else {
        balance = vals.currentBalance * Math.pow(1 + monthlyRate, monthsToInvest) +
                  monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToInvest) - 1) / monthlyRate);
        totalContributions += monthlyContribution * monthsToInvest;
      }
    }

    setResults({
      balance,
      totalContributions,
      totalGrowth: balance - totalContributions,
      years,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<RothIraInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
