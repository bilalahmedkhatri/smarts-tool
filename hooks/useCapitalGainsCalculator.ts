"use client";

import { useState } from 'react';
import { calculateCapitalGains, defaultCapitalGainsYear, type CapitalGainsInputs } from '../lib/capital-gains-utils';
export type { CapitalGainsInputs, CapitalGainsResults } from '../lib/capital-gains-utils';

export function useCapitalGainsCalculator() {
  const [inputs, setInputs] = useState<CapitalGainsInputs>(() => ({
    purchasePrice: 0, salePrice: 0, holdingPeriod: 'long', taxableIncome: 0,
    filingStatus: 'single', taxYear: defaultCapitalGainsYear(),
  }));
  const updateInputs = (newInputs: Partial<CapitalGainsInputs>) =>
    setInputs(prev => ({ ...prev, ...newInputs }));
  return { inputs, results: calculateCapitalGains(inputs), updateInputs, isLoaded: true };
}
