import { useState, useEffect, useMemo } from 'react';
import { calculateTax, TaxInputs, TaxYear, defaultTaxYear, nonnegative } from '@/lib/tax-utils';

export function useTaxCalculator() {
  const [taxYear, setTaxYear] = useState<TaxYear>(2026);
  useEffect(() => { setTaxYear(defaultTaxYear()); }, []);
  const [grossSalary, setGrossSalary] = useState<number>(100000);
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single');
  const [state, setState] = useState<string>('Texas');
  const [preTaxDeductions, setPreTaxDeductions] = useState<number>(0);

  const inputs = useMemo<TaxInputs>(() => ({
    taxYear,
    grossSalary,
    filingStatus,
    state,
    preTaxDeductions,
  }), [taxYear, grossSalary, filingStatus, state, preTaxDeductions]);

  const outputs = useMemo(() => calculateTax(inputs), [inputs]);

  const updateInput = (key: keyof TaxInputs, value: any) => {
    switch (key) {
      case 'taxYear':
        if ([2025, 2026, 2027].includes(Number(value))) setTaxYear(Number(value) as TaxYear);
        break;
      case 'grossSalary':
        setGrossSalary(nonnegative(Number(value)));
        break;
      case 'filingStatus':
        setFilingStatus(value);
        break;
      case 'state':
        setState(value);
        break;
      case 'preTaxDeductions':
        setPreTaxDeductions(nonnegative(Number(value)));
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
