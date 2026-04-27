"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BMIInputs, calculateBMI, BMIResults, UnitSystem } from '../lib/bmi-utils';

const DEFAULT_INPUTS: BMIInputs = {
  unitSystem: 'imperial',
  weight: 160,
  heightFt: 5,
  heightIn: 10,
  heightCm: 178,
  age: 25,
  gender: 'male',
};

export function useBMICalculator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const [inputs, setInputs] = useState<BMIInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<BMIResults>(calculateBMI(DEFAULT_INPUTS));

  // Initialize from URL
  useEffect(() => {
    const u = (searchParams.get('u') as UnitSystem) || DEFAULT_INPUTS.unitSystem;
    const w = parseFloat(searchParams.get('w') || '') || DEFAULT_INPUTS.weight;
    const hf = parseInt(searchParams.get('hf') || '') || DEFAULT_INPUTS.heightFt;
    const hi = parseInt(searchParams.get('hi') || '') || DEFAULT_INPUTS.heightIn;
    const hc = parseInt(searchParams.get('hc') || '') || DEFAULT_INPUTS.heightCm;
    const a = parseInt(searchParams.get('a') || '') || DEFAULT_INPUTS.age;
    const g = (searchParams.get('g') as 'male' | 'female') || DEFAULT_INPUTS.gender;

    const newInputs: BMIInputs = {
      unitSystem: u,
      weight: w,
      heightFt: hf,
      heightIn: hi,
      heightCm: hc,
      age: a,
      gender: g,
    };

    setInputs(newInputs);
    setResults(calculateBMI(newInputs));
    setIsLoaded(true);
  }, [searchParams]);

  // Sync with URL
  const updateParams = useCallback((newInputs: BMIInputs) => {
    const params = new URLSearchParams();
    params.set('u', newInputs.unitSystem);
    params.set('w', newInputs.weight.toString());
    params.set('hf', newInputs.heightFt.toString());
    params.set('hi', newInputs.heightIn.toString());
    params.set('hc', newInputs.heightCm.toString());
    params.set('a', newInputs.age.toString());
    params.set('g', newInputs.gender);
    
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [router]);

  const updateInputs = (updates: Partial<BMIInputs>) => {
    const nextInputs = { ...inputs, ...updates };
    setInputs(nextInputs);
    setResults(calculateBMI(nextInputs));
    updateParams(nextInputs);
  };

  return {
    inputs,
    results,
    updateInputs,
    isLoaded,
  };
}
