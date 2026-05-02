"use client";

import { useState, useCallback, useEffect } from 'react';

export interface Four01kInputs {
  currentAge: number;
  retirementAge: number;
  currentBalance: number;
  annualSalary: number;
  contributionPercent: number;
  employerMatchPercent: number;
  employerMatchLimit: number;
  annualReturn: number;
  annualSalaryIncrease: number;
}

export interface Four01kResults {
  balance: number;
  totalMyContributions: number;
  totalEmployerContributions: number;
  totalGrowth: number;
}

const DEFAULT_INPUTS: Four01kInputs = {
  currentAge: 30,
  retirementAge: 65,
  currentBalance: 25000,
  annualSalary: 75000,
  contributionPercent: 10,
  employerMatchPercent: 50,
  employerMatchLimit: 6,
  annualReturn: 7,
  annualSalaryIncrease: 2,
};

export function useFour01kCalculator() {
  const [inputs, setInputs] = useState<Four01kInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<Four01kResults>({
    balance: 0,
    totalMyContributions: 0,
    totalEmployerContributions: 0,
    totalGrowth: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: Four01kInputs) => {
    let balance = vals.currentBalance;
    let totalMyContributions = 0;
    let totalEmployerContributions = 0;
    let currentTempSalary = vals.annualSalary;

    const years = Math.max(0, vals.retirementAge - vals.currentAge);

    for (let i = 0; i < years; i++) {
      const myContribution = currentTempSalary * (vals.contributionPercent / 100);
      const matchablePercentage = Math.min(vals.contributionPercent, vals.employerMatchLimit);
      const employerContribution = currentTempSalary * (matchablePercentage / 100) * (vals.employerMatchPercent / 100);

      const totalAnnualContribution = myContribution + employerContribution;
      balance = (balance * (1 + (vals.annualReturn / 100))) + totalAnnualContribution;

      totalMyContributions += myContribution;
      totalEmployerContributions += employerContribution;
      currentTempSalary = currentTempSalary * (1 + (vals.annualSalaryIncrease / 100));
    }

    const totalGrowth = balance - vals.currentBalance - totalMyContributions - totalEmployerContributions;

    setResults({
      balance,
      totalMyContributions,
      totalEmployerContributions,
      totalGrowth,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<Four01kInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
