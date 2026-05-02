"use client";

import { useState, useCallback, useEffect } from 'react';

export interface CreditUtilizationInputs {
  totalBalance: number;
  totalLimit: number;
}

export interface CreditUtilizationResults {
  ratio: number;
  status: string;
  statusColor: string;
  target30: number;
  target10: number;
}

const DEFAULT_INPUTS: CreditUtilizationInputs = {
  totalBalance: 3500,
  totalLimit: 10000,
};

export function useCreditUtilizationCalculator() {
  const [inputs, setInputs] = useState<CreditUtilizationInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CreditUtilizationResults>({
    ratio: 0,
    status: '',
    statusColor: '',
    target30: 0,
    target10: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: CreditUtilizationInputs) => {
    if (vals.totalLimit <= 0) {
      setResults({ ratio: 0, status: 'N/A', statusColor: 'text-slate-600', target30: 0, target10: 0 });
      return;
    }

    const ratio = (vals.totalBalance / vals.totalLimit) * 100;
    
    let status = '';
    let statusColor = '';

    if (ratio <= 10) {
      status = 'Excellent';
      statusColor = 'text-emerald-600';
    } else if (ratio <= 30) {
      status = 'Good';
      statusColor = 'text-blue-600';
    } else if (ratio <= 50) {
      status = 'Fair / Warning';
      statusColor = 'text-amber-600';
    } else {
      status = 'Poor / High Risk';
      statusColor = 'text-red-600';
    }

    const target30 = vals.totalLimit * 0.30;
    const target10 = vals.totalLimit * 0.10;

    setResults({
      ratio,
      status,
      statusColor,
      target30,
      target10,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<CreditUtilizationInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
