export type TaxYear = 2025 | 2026 | 2027;
export type FilingStatus = 'single' | 'married';

export interface TaxInputs {
  grossSalary: number;
  filingStatus: FilingStatus;
  state: string;
  preTaxDeductions: number;
  taxYear: TaxYear;
}

export interface TaxOutputs {
  grossSalary: number;
  taxableIncome: number;
  preTaxDeductions: number;
  federalTax: number;
  stateTax: number;
  socialSecurityTax: number;
  medicareTax: number;
  ficaTax: number;
  netPay: number;
  monthlyNetPay: number;
  effectiveTaxRate: number;
  totalTax: number;
}

// IRS Rev. Proc. 2024-40, 2025-32 and 2027 inflation adjustments;
// 2025 standard deduction includes the Working Families Tax Cuts amendment.
// https://www.irs.gov/irb/2025-45_IRB
// https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts
// SSA annual wage bases: https://www.ssa.gov/oact/COLA/cbb.html
export const TAX_TABLES: Record<TaxYear, {
  deduction: Record<FilingStatus, number>;
  brackets: Record<FilingStatus, readonly number[]>;
  wageBase: number;
}> = {
  2025: {
    deduction: { single: 15750, married: 31500 },
    brackets: {
      single: [11925, 48475, 103350, 197300, 250525, 626350],
      married: [23850, 96950, 206700, 394600, 501050, 751600],
    },
    wageBase: 176100,
  },
  2026: {
    deduction: { single: 16100, married: 32200 },
    brackets: {
      single: [12400, 50400, 105700, 201775, 256225, 640600],
      married: [24800, 100800, 211400, 403550, 512450, 768700],
    },
    wageBase: 184500,
  },
  2027: {
    deduction: { single: 16600, married: 33200 },
    brackets: {
      single: [12800, 52025, 109125, 208325, 264550, 661375],
      married: [25600, 104050, 218250, 416650, 529100, 793650],
    },
    wageBase: 192300,
  },
};
const rates = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37] as const;
const noTaxStates = new Set(['Alaska', 'Florida', 'Nevada', 'South Dakota', 'Tennessee', 'Texas', 'Washington', 'Wyoming', 'New Hampshire']);

export function defaultTaxYear(date = new Date()): TaxYear {
  return date.getUTCFullYear() >= 2027 ? 2027 : date.getUTCFullYear() <= 2025 ? 2025 : 2026;
}

export function nonnegative(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

/** Shared annual federal wage-tax estimate, not Form W-4 withholding. */
export function estimateFederalWageTaxes(inputs: Omit<TaxInputs, 'state'>) {
  const grossSalary = nonnegative(inputs.grossSalary);
  const filingStatus = inputs.filingStatus === 'married' ? 'married' : 'single';
  const preTaxDeductions = Math.min(grossSalary, nonnegative(inputs.preTaxDeductions));
  const table = TAX_TABLES[inputs.taxYear] ?? TAX_TABLES[defaultTaxYear()];
  const taxableIncome = Math.max(0, grossSalary - table.deduction[filingStatus] - preTaxDeductions);
  const limits = table.brackets[filingStatus];
  const federalTax = rates.reduce((tax, rate, i) => {
    const floor = i === 0 ? 0 : limits[i - 1];
    const ceiling = limits[i] ?? Infinity;
    return tax + Math.max(0, Math.min(taxableIncome, ceiling) - floor) * rate;
  }, 0);
  // Modeled deductions reduce income-tax wages only (e.g. traditional 401(k)).
  // Additional Medicare estimates annual liability, not employer withholding.
  const socialSecurityTax = Math.min(grossSalary, table.wageBase) * 0.062;
  const regularMedicareTax = grossSalary * 0.0145;
  const additionalMedicareTax = Math.max(0, grossSalary - (filingStatus === 'married' ? 250000 : 200000)) * 0.009;
  const medicareTax = regularMedicareTax + additionalMedicareTax;
  const ficaTax = socialSecurityTax + medicareTax;
  return { grossSalary, taxableIncome, preTaxDeductions, federalTax, socialSecurityTax,
    regularMedicareTax, additionalMedicareTax, medicareTax, ficaTax };
}

/** Simplified annual liability estimate for one wage earner, not Form W-4 withholding. */
export function calculateTax(inputs: TaxInputs): TaxOutputs {
  const { grossSalary, taxableIncome, preTaxDeductions, federalTax, socialSecurityTax,
    medicareTax, ficaTax } = estimateFederalWageTaxes(inputs);
  // An illustrative 5% allowance, not a state-specific rate or tax return.
  const stateTax = noTaxStates.has(inputs.state) ? 0 : taxableIncome * 0.05;
  const totalTax = federalTax + ficaTax + stateTax;
  const netPay = grossSalary - totalTax - preTaxDeductions;

  return { grossSalary, taxableIncome, preTaxDeductions, federalTax, stateTax,
    socialSecurityTax, medicareTax, ficaTax, netPay, monthlyNetPay: netPay / 12,
    effectiveTaxRate: grossSalary > 0 ? totalTax / grossSalary * 100 : 0, totalTax };
}
