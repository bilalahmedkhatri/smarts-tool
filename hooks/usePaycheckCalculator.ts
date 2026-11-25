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

function computePaycheckSync(vals: PaycheckInputs): PaycheckResults {
  const salary = Math.max(0, vals.annualSalary);
  const standardDeduction = vals.filingStatus === 'single' ? 14600 : 29200;
  const taxableIncome = Math.max(0, salary - standardDeduction);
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
  const socialSecurityTax = Math.min(salary, SS_LIMIT) * 0.062;
  const medicareTax = salary * 0.0145;

  const totalAnnualTaxes = federalTax + socialSecurityTax + medicareTax;
  const netAnnualIncome = Math.max(0, salary - totalAnnualTaxes);
  const freq = vals.payFrequency || 26;

  return {
    grossPerPaycheck: salary / freq,
    federalTaxPerPaycheck: federalTax / freq,
    ficaPerPaycheck: (socialSecurityTax + medicareTax) / freq,
    netPerPaycheck: netAnnualIncome / freq,
    totalAnnualTaxes,
    netAnnualIncome,
  };
}

export function usePaycheckCalculator() {
  const [inputs, setInputs] = useState<PaycheckInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<PaycheckResults>(() => computePaycheckSync(DEFAULT_INPUTS));
  const [isLoaded, setIsLoaded] = useState(true);

  const calculate = useCallback((vals: PaycheckInputs) => {
    setResults(computePaycheckSync(vals));
  }, []);

  useEffect(() => {
    calculate(inputs);
  }, [inputs, calculate]);

  const updateInputs = (newInputs: Partial<PaycheckInputs>) => {
    setInputs(prev => ({ ...prev, ...newInputs }));
  };

  return { inputs, results, updateInputs, isLoaded };
}
