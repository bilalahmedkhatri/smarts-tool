"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  RetirementOpportunityCostInputs,
  RetirementOpportunityCostResults,
  calculateRetirementOpportunityCost,
} from '../lib/retirement-opportunity-cost-utils';

const DEFAULT_INPUTS: RetirementOpportunityCostInputs = {
  currentAge: 55,
  earlyClaimAge: 62,
  lateClaimAge: 67,
  earlyBenefit: 1500,
  lateBenefit: 2100,
  marketReturnRate: 5,
  lifeExpectancy: 90,
};

export function useRetirementOpportunityCost() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);
  const [inputs, setInputs] = useState<RetirementOpportunityCostInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<RetirementOpportunityCostResults>(
    calculateRetirementOpportunityCost(DEFAULT_INPUTS)
  );

  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };

    const newInputs: RetirementOpportunityCostInputs = {
      currentAge: get('ca', DEFAULT_INPUTS.currentAge),
      earlyClaimAge: get('eca', DEFAULT_INPUTS.earlyClaimAge),
      lateClaimAge: get('lca', DEFAULT_INPUTS.lateClaimAge),
      earlyBenefit: get('eb', DEFAULT_INPUTS.earlyBenefit),
      lateBenefit: get('lb', DEFAULT_INPUTS.lateBenefit),
      marketReturnRate: get('mrr', DEFAULT_INPUTS.marketReturnRate),
      lifeExpectancy: get('le', DEFAULT_INPUTS.lifeExpectancy),
    };

    setInputs(newInputs);
    setResults(calculateRetirementOpportunityCost(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  const updateParams = useCallback(
    (newInputs: RetirementOpportunityCostInputs) => {
      const params = new URLSearchParams();
      params.set('ca', newInputs.currentAge.toString());
      params.set('eca', newInputs.earlyClaimAge.toString());
      params.set('lca', newInputs.lateClaimAge.toString());
      params.set('eb', newInputs.earlyBenefit.toString());
      params.set('lb', newInputs.lateBenefit.toString());
      params.set('mrr', newInputs.marketReturnRate.toString());
      params.set('le', newInputs.lifeExpectancy.toString());
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router]
  );

  const updateInputs = (updates: Partial<RetirementOpportunityCostInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateRetirementOpportunityCost(nextInputs));
    updateParams(nextInputs);
  };

  return { inputs, results, updateInputs, isLoaded };
}
