"use client";

import { useState, useCallback, useEffect } from 'react';

export interface PaycheckInputs {
  annualSalary: number;
  payFrequency: number;
  filingStatus: string;
}

export interface PaycheckResults {
  grossPerPaycheck: number;
  federalTaxPerPaycheck: number;
  ficaPerPaycheck: number;
  netPerPaycheck: number;
  totalAnnualTaxes: number;
  netAnnualIncome: number;
}

const DEFAULT_INPUTS: PaycheckInputs = {
  annualSalary: 75000,
  payFrequency: 26,
  filingStatus: 'single',
};

export function usePaycheckCalculator() {
  const [inputs, setInputs] = useState<PaycheckInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<PaycheckResults>({
    grossPerPaycheck: 0,
    federalTaxPerPaycheck: 0,
    ficaPerPaycheck: 0,
    netPerPaycheck: 0,
    totalAnnualTaxes: 0,
    netAnnualIncome: 0,
  });
  const [isLoaded, setIsLoaded] = useState(false);

  const calculate = useCallback((vals: PaycheckInputs) => {
    // Simplified 2026 tax approximation for illustration
    const standardDeduction = vals.filingStatus === 'single' ? 14600 : 29200;
    let taxableIncome = Math.max(0, vals.annualSalary - standardDeduction);
    let federalTax = 0;

    if (vals.filingStatus === 'single') {
      if (taxableIncome > 100525) federalTax = 16290 + (taxableIncome - 100525) * 0.24;
      else if (taxableIncome > 47150) federalTax = 5147 + (taxableIncome - 47150) * 0.22;
      else if (taxableIncome > 11600) federalTax = 1160 + (taxableIncome - 11600) * 0.12;
      else federalTax = taxableIncome * 0.10;
    } else {
      if (taxableIncome > 201050) federalTax = 32580 + (taxableIncome - 201050) * 0.24;
      else if (taxableIncome > 94300) federalTax = 10294 + (taxableIncome - 94300) * 0.22;
      else if (taxableIncome > 23200) federalTax = 2320 + (taxableIncome - 23200) * 0.12;
      else federalTax = taxableIncome * 0.10;
    }

    const SS_LIMIT = 168600;
    const socialSecurityTax = Math.min(vals.annualSalary, SS_LIMIT) * 0.062;
    const medicareTax = vals.annualSalary * 0.0145;

    const totalAnnualTaxes = federalTax + socialSecurityTax + medicareTax;
    const netAnnualIncome = vals.annualSalary - totalAnnualTaxes;

    setResults({
      grossPerPaycheck: vals.annualSalary / vals.payFrequency,
      federalTaxPerPaycheck: federalTax / vals.payFrequency,
      ficaPerPaycheck: (socialSecurityTax + medicareTax) / vals.payFrequency,
      netPerPaycheck: netAnnualIncome / vals.payFrequency,
      totalAnnualTaxes,
      netAnnualIncome,
    });
  }, []);

  useEffect(() => {
    calculate(inputs);
    setIsLoaded(true);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<PaycheckInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
