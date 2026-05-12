"use client";

import { useState, useCallback, useEffect } from 'react';

export interface DividendInputs {
  initialInvestment: number;
  annualContribution: number;
  dividendYield: number;
  stockGrowthRate: number;
  yearsToGrow: number;
  reinvestDividends: boolean;
}

export interface DividendResults {
  balance: number;
  totalContributions: number;
  totalDividends: number;
  finalAnnualDividend: number;
}

const DEFAULT_INPUTS: DividendInputs = {
  initialInvestment: 0,
  annualContribution: 0,
  dividendYield: 0,
  stockGrowthRate: 0,
  yearsToGrow: 0,
  reinvestDividends: true,
};

export function useDividendCalculator() {
  const [inputs, setInputs] = useState<DividendInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<DividendResults>({
    balance: 0,
    totalContributions: 0,
    totalDividends: 0,
    finalAnnualDividend: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: DividendInputs) => {
    let balance = vals.initialInvestment;
    let totalDividends = 0;
    let totalContributions = vals.initialInvestment;

    for (let i = 0; i < vals.yearsToGrow; i++) {
      balance += vals.annualContribution;
      totalContributions += vals.annualContribution;

      const appreciation = balance * (vals.stockGrowthRate / 100);
      const dividends = balance * (vals.dividendYield / 100);
      totalDividends += dividends;

      balance += appreciation;
      if (vals.reinvestDividends) {
        balance += dividends;
      }
    }

    const finalAnnualDividend = balance * (vals.dividendYield / 100);

    setResults({
      balance,
      totalContributions,
      totalDividends,
      finalAnnualDividend,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<DividendInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
