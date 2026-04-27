"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InvestmentInputs, calculateInvestment, InvestmentResults } from '../lib/investment-utils';

const DEFAULT_INPUTS: InvestmentInputs = {
  initialInvestment: 10000,
  monthlyContribution: 500,
  years: 20,
  expectedReturn: 8,
  compoundingFrequency: 'monthly',
};

export function useInvestmentCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<InvestmentInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<InvestmentResults>(calculateInvestment(DEFAULT_INPUTS));

  useEffect(() => {
    const parse = (key: string, def: number) => parseFloat(searchParams.get(key) || '') || def;
    
    const newInputs: InvestmentInputs = {
      initialInvestment: parse('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: parse('mc', DEFAULT_INPUTS.monthlyContribution),
      years: parse('y', DEFAULT_INPUTS.years),
      expectedReturn: parse('er', DEFAULT_INPUTS.expectedReturn),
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
