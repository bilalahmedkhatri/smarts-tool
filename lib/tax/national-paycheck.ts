import { estimateFederalWageTaxes, type FilingStatus } from '../tax-utils';

export type NationalPaycheckYear = 2026 | 2027;
export interface PaycheckInputs {
  annualSalary: number;
  payFrequency: number;
  filingStatus: FilingStatus;
  taxYear: NationalPaycheckYear;
}
export interface PaycheckResults {
  grossPerPaycheck: number;
  federalTaxPerPaycheck: number;
  ficaPerPaycheck: number;
  netPerPaycheck: number;
  totalAnnualTaxes: number;
  netAnnualIncome: number;
}

export function defaultPaycheckYear(date = new Date()): NationalPaycheckYear {
  return date.getUTCFullYear() >= 2027 ? 2027 : 2026;
}

/** Federal-only planning estimate; state, local and other payroll deductions are excluded. */
export function estimateNationalPaycheck(inputs: PaycheckInputs): PaycheckResults {
  const { grossSalary, federalTax, ficaTax } = estimateFederalWageTaxes({
    grossSalary: inputs.annualSalary, filingStatus: inputs.filingStatus,
    taxYear: inputs.taxYear, preTaxDeductions: 0,
  });
  const frequency = Number.isInteger(inputs.payFrequency) && inputs.payFrequency > 0
    ? inputs.payFrequency : 26;
  const totalAnnualTaxes = federalTax + ficaTax;
  const netAnnualIncome = Math.max(0, grossSalary - totalAnnualTaxes);
  return {
    grossPerPaycheck: grossSalary / frequency,
    federalTaxPerPaycheck: federalTax / frequency,
    ficaPerPaycheck: ficaTax / frequency,
    netPerPaycheck: netAnnualIncome / frequency,
    totalAnnualTaxes, netAnnualIncome,
  };
}
