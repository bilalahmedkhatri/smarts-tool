"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CompoundInterestInputs,
  CompoundInterestResults,
  calculateCompoundInterest,
  CompoundingFrequency,
} from '../lib/compound-interest-utils';

const DEFAULT_INPUTS: CompoundInterestInputs = {
  initialInvestment: 10000,
  monthlyContribution: 500,
  interestRate: 7,
  years: 20,
  compoundingFrequency: 'monthly',
};

export function useCompoundInterestCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);
  const [inputs, setInputs] = useState<CompoundInterestInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CompoundInterestResults>(
    calculateCompoundInterest(DEFAULT_INPUTS)
  );

  useEffect(() => {
    const parse = (key: string, def: number) => parseFloat(searchParams.get(key) || '') || def;

    const newInputs: CompoundInterestInputs = {
      initialInvestment: parse('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: parse('mc', DEFAULT_INPUTS.monthlyContribution),
      interestRate: parse('ir', DEFAULT_INPUTS.interestRate),
      years: parse('y', DEFAULT_INPUTS.years),
      compoundingFrequency: (searchParams.get('cf') as CompoundingFrequency) || DEFAULT_INPUTS.compoundingFrequency,
    };

    setInputs(newInputs);
    setResults(calculateCompoundInterest(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  const updateParams = useCallback(
    (newInputs: CompoundInterestInputs) => {
      const params = new URLSearchParams();
      params.set('ii', newInputs.initialInvestment.toString());
      params.set('mc', newInputs.monthlyContribution.toString());
      params.set('ir', newInputs.interestRate.toString());
      params.set('y', newInputs.years.toString());
      params.set('cf', newInputs.compoundingFrequency);
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router]
  );

  const updateInputs = (updates: Partial<CompoundInterestInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateCompoundInterest(nextInputs));
    updateParams(nextInputs);
  };

  return { inputs, results, updateInputs, isLoaded };
}
