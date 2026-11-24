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

export function useBMICalculator(defaultUnit?: UnitSystem) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoaded, setIsLoaded] = useState(false);

  const initialUnit = (searchParams.get('u') as UnitSystem) || defaultUnit || DEFAULT_INPUTS.unitSystem;

  const [inputs, setInputs] = useState<BMIInputs>({
    ...DEFAULT_INPUTS,
    unitSystem: initialUnit,
    weight: initialUnit === 'metric' ? 72 : 160,
  });
  const [results, setResults] = useState<BMIResults>(calculateBMI({
    ...DEFAULT_INPUTS,
    unitSystem: initialUnit,
    weight: initialUnit === 'metric' ? 72 : 160,
  }));

  // Initialize from URL or defaultUnit
  useEffect(() => {
    const urlUnit = searchParams.get('u') as UnitSystem;
    const u = urlUnit || defaultUnit || DEFAULT_INPUTS.unitSystem;
    const defaultWeight = u === 'metric' ? 72 : DEFAULT_INPUTS.weight;
    const w = parseFloat(searchParams.get('w') || '') || defaultWeight;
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
  }, [searchParams, defaultUnit]);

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
