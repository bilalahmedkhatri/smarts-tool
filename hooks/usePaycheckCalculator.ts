"use client";

import { useState, useEffect, useMemo } from 'react';
import { defaultPaycheckYear, estimateNationalPaycheck, type PaycheckInputs } from '@/lib/tax/national-paycheck';
export type { PaycheckInputs, PaycheckResults } from '@/lib/tax/national-paycheck';

const DEFAULT_INPUTS: PaycheckInputs = {
  annualSalary: 75000, payFrequency: 26, filingStatus: 'single', taxYear: 2026,
};

export function usePaycheckCalculator() {
  const [inputs, setInputs] = useState<PaycheckInputs>(DEFAULT_INPUTS);
  // The static HTML and hydration use the same initial year. Switch to the
  // current reviewed federal year on mount, while preserving manual selection.
  useEffect(() => {
    setInputs(prev => ({ ...prev, taxYear: defaultPaycheckYear() }));
  }, []);
  const results = useMemo(() => estimateNationalPaycheck(inputs), [inputs]);
  const updateInputs = (newInputs: Partial<PaycheckInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };
  return { inputs, results, updateInputs, isLoaded: true };
}
