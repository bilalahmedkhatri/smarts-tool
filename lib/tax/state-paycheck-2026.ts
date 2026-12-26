import type { StateTaxInfo } from '../data/us-states-tax-2026';

export type PaycheckFilingStatus = 'single' | 'married';
type StateTaxInputs = Pick<StateTaxInfo, 'hasIncomeTax' | 'standardDeductionSingle' | 'estimatedEffectiveRate'> & Partial<Pick<StateTaxInfo, 'slug'>>;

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

  // Four reviewed 2026 state schedules; remaining states retain illustrative estimates.
  // Resident employee wages only. Local taxes and other adjustments/credits excluded.
  const joint = filingStatus === 'married';
  let stateTax = 0;
  if (stateInfo.hasIncomeTax) {
    switch (stateInfo.slug) {
      case 'nebraska': {
        // Final 2026 tax calculation schedule + Form 1040N, lines 6 and 18.
        // https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/2026_tax_calculation_schedule.pdf
        const taxable = Math.max(0, gross - (joint ? 17700 : 8850));
        const [first, second, third] = joint ? [8250, 49530, 79800] : [4130, 24760, 39900];
        const tax = taxable <= first ? taxable * .0246
          : taxable <= second ? (joint ? 202.95 : 101.60) + (taxable - first) * .0351
          : taxable <= third ? (joint ? 1651.88 : 825.71) + (taxable - second) * .0455
          : (joint ? 3029.16 : 1514.58) + (taxable - third) * .0455;
        stateTax = Math.max(0, tax - 176 * (joint ? 2 : 1));
        break;
      }
      case 'indiana':
        // IN DOR 2026 individual adjusted gross income rate and personal exemption.
        stateTax = Math.max(0, gross - (joint ? 2000 : 1000)) * .0295;
        break;
      case 'kentucky':
        // KY DOR 2026 $3,360 standard deduction (one for a joint return).
        stateTax = Math.max(0, gross - 3360) * .035;
        break;
      case 'north-carolina':
        stateTax = Math.max(0, gross - (joint ? 25500 : 12750)) * .0399;
        break;
      default: {
        const deduction = stateInfo.standardDeductionSingle * (joint ? 2 : 1);
        stateTax = Math.max(0, gross - deduction) * stateInfo.estimatedEffectiveRate;
      }
    }
  }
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
