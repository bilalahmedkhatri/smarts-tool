"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CompoundInterestInputs,
  CompoundInterestResults,
  calculateCompoundInterest,
  normalizeCompoundInputs,
  CompoundingFrequency,
} from '../lib/compound-interest-utils';

const DEFAULT_INPUTS: CompoundInterestInputs = {
  initialInvestment: 0,
  monthlyContribution: 0,
  interestRate: 0,
  years: 0,
  compoundingFrequency: 'monthly',
};

export function useCompoundInterestCalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(true);
  const [inputs, setInputs] = useState<CompoundInterestInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CompoundInterestResults>(
    calculateCompoundInterest(DEFAULT_INPUTS)
  );

  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      const value = v === null || v.trim() === "" ? def : Number(v);
      return Number.isFinite(value) ? value : def;
    };

    const newInputs = normalizeCompoundInputs({
      initialInvestment: get('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: get('mc', DEFAULT_INPUTS.monthlyContribution),
      interestRate: get('ir', DEFAULT_INPUTS.interestRate),
      years: get('y', DEFAULT_INPUTS.years),
      compoundingFrequency: (searchParams.get('cf') as CompoundingFrequency) || DEFAULT_INPUTS.compoundingFrequency,
    });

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
    const nextInputs = normalizeCompoundInputs({ ...inputs, ...updates });
    setInputs(nextInputs);
    setResults(calculateCompoundInterest(nextInputs));
    updateParams(nextInputs);
  };

  return { inputs, results, updateInputs, isLoaded };
}
