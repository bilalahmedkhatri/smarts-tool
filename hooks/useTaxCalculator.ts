import { useState, useEffect, useMemo } from 'react';
import { calculateTax, TaxInputs } from '@/lib/tax-utils';

export function useTaxCalculator() {
  const [grossSalary, setGrossSalary] = useState<number>(100000);
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single');
  const [state, setState] = useState<string>('Texas');
  const [preTaxDeductions, setPreTaxDeductions] = useState<number>(0);

  const inputs = useMemo<TaxInputs>(() => ({
    grossSalary,
    filingStatus,
    state,
    preTaxDeductions,
  }), [grossSalary, filingStatus, state, preTaxDeductions]);

  const outputs = useMemo(() => calculateTax(inputs), [inputs]);

  const updateInput = (key: keyof TaxInputs, value: any) => {
    switch (key) {
      case 'grossSalary':
        setGrossSalary(Number(value));
        break;
      case 'filingStatus':
        setFilingStatus(value);
        break;
      case 'state':
        setState(value);
        break;
      case 'preTaxDeductions':
        setPreTaxDeductions(Number(value));
        break;
    }
  };

  return {
    inputs,
    outputs,
    updateInput,
    // Keep individual setters just in case
    setGrossSalary,
    setFilingStatus,
    setState,
    setPreTaxDeductions,
  };
}
