import type { StateTaxInfo } from '../data/us-states-tax-2026';

export type PaycheckFilingStatus = 'single' | 'married';
type StateTaxInputs = Pick<StateTaxInfo, 'hasIncomeTax' | 'standardDeductionSingle' | 'estimatedEffectiveRate'>;

// IRS Rev. Proc. 2025-32, sections 4.01 and 4.14.
const standardDeduction = { single: 16_100, married: 32_200 };
const brackets: Record<PaycheckFilingStatus, readonly number[]> = {
  single: [12_400, 50_400, 105_700, 201_775, 256_225, 640_600],
  married: [24_800, 100_800, 211_400, 403_550, 512_450, 768_700],
};
const rates = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37] as const;

// https://www.ssa.gov/oact/COLA/cbb.html
const socialSecurityWageBase = 184_500;

/** Annualized estimate for a single wage earner; not a Form W-4 withholding calculation. */
export function estimateStatePaycheck2026({
  annualSalary,
  payFrequency,
  filingStatus,
  stateInfo,
}: {
  annualSalary: number;
  payFrequency: number;
  filingStatus: PaycheckFilingStatus;
  stateInfo: StateTaxInputs;
}) {
  const gross = Number.isFinite(annualSalary) ? Math.max(0, annualSalary) : 0;
  const frequency = Number.isInteger(payFrequency) && payFrequency > 0 ? payFrequency : 26;
  const federalTaxable = Math.max(0, gross - standardDeduction[filingStatus]);
  const limits = brackets[filingStatus];
  const federalTax = rates.reduce((tax, rate, i) => {
    const floor = i === 0 ? 0 : limits[i - 1];
    const ceiling = limits[i] ?? Infinity;
    return tax + Math.max(0, Math.min(federalTaxable, ceiling) - floor) * rate;
  }, 0);

  const socialSecurityTax = Math.min(gross, socialSecurityWageBase) * 0.062;
  const medicareTax = gross * 0.0145;
  // Estimate final liability, not employer withholding: https://www.irs.gov/taxtopics/tc560
  const additionalMedicareTax = Math.max(0, gross - (filingStatus === 'married' ? 250_000 : 200_000)) * 0.009;
  const fica = socialSecurityTax + medicareTax + additionalMedicareTax;

  // Preserve the existing state approximation; this is not a state payroll engine.
  const stateDeduction = stateInfo.standardDeductionSingle * (filingStatus === 'married' ? 2 : 1);
  const stateTax = stateInfo.hasIncomeTax
    ? Math.max(0, gross - stateDeduction) * stateInfo.estimatedEffectiveRate
    : 0;
  const totalAnnualTaxes = federalTax + fica + stateTax;
  const netAnnual = Math.max(0, gross - totalAnnualTaxes);
  const effectiveRate = gross > 0 ? (totalAnnualTaxes / gross) * 100 : 0;

  return {
    gross,
    federalTax,
    socialSecurityTax,
    medicareTax,
    additionalMedicareTax,
    fica,
    stateTax,
    netAnnual,
    effectiveRate,
    grossPerPaycheck: gross / frequency,
    federalPerPaycheck: federalTax / frequency,
    ficaPerPaycheck: fica / frequency,
    statePerPaycheck: stateTax / frequency,
    netPerPaycheck: netAnnual / frequency,
    netAnnualIncome: netAnnual,
    totalAnnualTaxes,
    effectiveTaxRate: effectiveRate,
    stateEffectiveRate: gross > 0 ? (stateTax / gross) * 100 : 0,
    zeroTaxDifference: stateInfo.hasIncomeTax
      ? Math.max(0, gross - (federalTax + fica)) - netAnnual
      : federalTaxable * 0.045,
  };
}
