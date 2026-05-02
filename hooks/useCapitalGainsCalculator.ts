"use client";

import { useState, useCallback, useEffect } from 'react';

export interface CapitalGainsInputs {
  purchasePrice: number;
  salePrice: number;
  holdingPeriod: string;
  taxableIncome: number;
  filingStatus: string;
}

export interface CapitalGainsResults {
  totalGain: number;
  taxOwed: number;
  netProfit: number;
  taxRateApplied: number;
  taxType: string;
}

const DEFAULT_INPUTS: CapitalGainsInputs = {
  purchasePrice: 10000,
  salePrice: 25000,
  holdingPeriod: 'long',
  taxableIncome: 85000,
  filingStatus: 'single',
};

export function useCapitalGainsCalculator() {
  const [inputs, setInputs] = useState<CapitalGainsInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CapitalGainsResults>({
    totalGain: 0,
    taxOwed: 0,
    netProfit: 0,
    taxRateApplied: 0,
    taxType: '',
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: CapitalGainsInputs) => {
    const totalGain = vals.salePrice - vals.purchasePrice;
    
    if (totalGain <= 0) {
      setResults({
        totalGain,
        taxOwed: 0,
        netProfit: totalGain,
        taxRateApplied: 0,
        taxType: 'None (Capital Loss or Break-Even)',
      });
      return;
    }

    let taxRateApplied = 0;
    let taxType = '';

    if (vals.holdingPeriod === 'short') {
      taxType = 'Short-Term (Ordinary Rate)';
      if (vals.filingStatus === 'single') {
        if (vals.taxableIncome > 609350) taxRateApplied = 37;
        else if (vals.taxableIncome > 243725) taxRateApplied = 35;
        else if (vals.taxableIncome > 191950) taxRateApplied = 32;
        else if (vals.taxableIncome > 100525) taxRateApplied = 24;
        else if (vals.taxableIncome > 47150) taxRateApplied = 22;
        else if (vals.taxableIncome > 11600) taxRateApplied = 12;
        else taxRateApplied = 10;
      } else {
        if (vals.taxableIncome > 731200) taxRateApplied = 37;
        else if (vals.taxableIncome > 487450) taxRateApplied = 35;
        else if (vals.taxableIncome > 383900) taxRateApplied = 32;
        else if (vals.taxableIncome > 201050) taxRateApplied = 24;
        else if (vals.taxableIncome > 94300) taxRateApplied = 22;
        else if (vals.taxableIncome > 23200) taxRateApplied = 12;
        else taxRateApplied = 10;
      }
    } else {
      taxType = 'Long-Term Rate';
      if (vals.filingStatus === 'single') {
        if (vals.taxableIncome <= 47025) taxRateApplied = 0;
        else if (vals.taxableIncome <= 518900) taxRateApplied = 15;
        else taxRateApplied = 20;
      } else {
        if (vals.taxableIncome <= 94050) taxRateApplied = 0;
        else if (vals.taxableIncome <= 583750) taxRateApplied = 15;
        else taxRateApplied = 20;
      }
    }

    const taxOwed = totalGain * (taxRateApplied / 100);

    setResults({
      totalGain,
      taxOwed,
      netProfit: totalGain - taxOwed,
      taxRateApplied,
      taxType,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<CapitalGainsInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
