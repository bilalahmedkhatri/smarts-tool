import { TAX_TABLES } from '../tax-utils';
import type { StateTaxInfo } from '../data/us-states-tax-2026';

export type PaycheckFilingStatus = 'single' | 'married';
type StateTaxInputs = Pick<StateTaxInfo, 'hasIncomeTax' | 'standardDeductionSingle' | 'estimatedEffectiveRate'> & Partial<Pick<StateTaxInfo, 'slug'>>;

export type PaycheckYear = 2026 | 2027;
const rates = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37] as const;
const reviewedRates = {
  nebraska: { 2026: '4.55%', 2027: '3.99%' },
  indiana: { 2026: '2.95%', 2027: '2.90%' },
  kentucky: { 2026: '3.50%', 2027: '3.50%' },
  'north-carolina': { 2026: '3.99%', 2027: '3.49%' },
} as const;
export function supports2027(slug?: string): boolean {
  return !!slug && Object.hasOwn(reviewedRates, slug);
}
export function reviewedTopRate(slug: string, year: PaycheckYear): string | undefined {
  return supports2027(slug) ? reviewedRates[slug as keyof typeof reviewedRates][year] : undefined;
}
/** Annualized estimate for a single wage earner; not a Form W-4 withholding calculation. */
export function estimateStatePaycheck({
  annualSalary,
  payFrequency,
  filingStatus,
  stateInfo,
  taxYear = 2026,
}: {
  annualSalary: number;
  payFrequency: number;
  filingStatus: PaycheckFilingStatus;
  stateInfo: StateTaxInputs;
  taxYear?: PaycheckYear;
}) {
  const gross = Number.isFinite(annualSalary) ? Math.max(0, annualSalary) : 0;
  const frequency = Number.isInteger(payFrequency) && payFrequency > 0 ? payFrequency : 26;
  if (taxYear === 2027 && !supports2027(stateInfo.slug)) throw new Error("2027 is not reviewed for this state");
  const table = TAX_TABLES[taxYear];
  const federalTaxable = Math.max(0, gross - table.deduction[filingStatus]);
  const limits = table.brackets[filingStatus];
  const federalTax = rates.reduce((tax, rate, i) => {
    const floor = i === 0 ? 0 : limits[i - 1];
    const ceiling = limits[i] ?? Infinity;
    return tax + Math.max(0, Math.min(federalTaxable, ceiling) - floor) * rate;
  }, 0);

  const socialSecurityTax = Math.min(gross, table.wageBase) * 0.062;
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
        if (taxYear === 2027) {
          // 2027 estimated tax worksheet, pages 4 and 6 (planning only).
          // https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/f_1040n-es.pdf
          const taxable = Math.max(0, gross - (joint ? 18200 : 9100));
          const [a,b,c] = joint ? [8520,51150,82410] : [4270,25570,41200];
          const tax = taxable <= a ? taxable * .0246
            : taxable <= b ? (joint ? 209.59 : 105.04) + (taxable-a)*.0351
            : taxable <= c ? (joint ? 1705.90 : 852.67) + (taxable-b)*.0399
            : (joint ? 2953.17 : 1476.31) + (taxable-c)*.0399;
          stateTax = Math.max(0, tax - 181 * (joint ? 2 : 1));
          break;
        }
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
        stateTax = Math.max(0, gross - (joint ? 2000 : 1000)) * (taxYear === 2027 ? .029 : .0295);
        break;
      case 'kentucky':
        // KY DOR 2026 $3,360 standard deduction (one for a joint return).
        stateTax = Math.max(0, gross - (taxYear === 2027 ? 3470 : 3360)) * .035;
        break;
      case 'north-carolina':
        stateTax = Math.max(0, gross - (joint ? 25500 : 12750)) * (taxYear === 2027 ? .0349 : .0399);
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

/** Compatibility entry point for existing 2026 static benchmarks. */
export function estimateStatePaycheck2026(inputs: Parameters<typeof estimateStatePaycheck>[0]) {
  return estimateStatePaycheck({ ...inputs, taxYear: 2026 });
}
