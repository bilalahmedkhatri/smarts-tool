"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InvestmentInputs, calculateInvestment, InvestmentResults } from '../lib/investment-utils';

const DEFAULT_INPUTS: InvestmentInputs = {
  initialInvestment: 0,
  monthlyContribution: 0,
  years: 0,
  expectedReturn: 0,
  compoundingFrequency: 'monthly',
};

export function useInvestmentCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<InvestmentInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<InvestmentResults>(calculateInvestment(DEFAULT_INPUTS));

  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };
    
    const newInputs: InvestmentInputs = {
      initialInvestment: get('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: get('mc', DEFAULT_INPUTS.monthlyContribution),
      years: get('y', DEFAULT_INPUTS.years),
      expectedReturn: get('er', DEFAULT_INPUTS.expectedReturn),
      compoundingFrequency: (searchParams.get('cf') as 'monthly' | 'annually') || DEFAULT_INPUTS.compoundingFrequency,
    };

    setInputs(newInputs);
    setResults(calculateInvestment(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  const updateParams = useCallback((newInputs: InvestmentInputs) => {
    const params = new URLSearchParams();
    params.set('ii', newInputs.initialInvestment.toString());
    params.set('mc', newInputs.monthlyContribution.toString());
    params.set('y', newInputs.years.toString());
    params.set('er', newInputs.expectedReturn.toString());
    params.set('cf', newInputs.compoundingFrequency);
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<InvestmentInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateInvestment(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
