import { TAX_TABLES, type FilingStatus } from './tax-utils';

export type CapitalGainsYear = 2026 | 2027;
export interface CapitalGainsInputs {
  purchasePrice: number;
  salePrice: number;
  holdingPeriod: string;
  taxableIncome: number;
  filingStatus: FilingStatus;
  taxYear: CapitalGainsYear;
}
export interface CapitalGainsResults {
  totalGain: number;
  taxOwed: number;
  netProfit: number;
  taxRateApplied: number;
  taxType: string;
  taxYear: CapitalGainsYear;
}

// IRS Rev. Proc. 2025-32 section 4.03 and 2026-35 section 3.03.
// https://www.irs.gov/irb/2025-45_IRB
// https://www.irs.gov/irb/2026-48_irb
const LTCG: Record<CapitalGainsYear, Record<FilingStatus, readonly number[]>> = {
  2026: { single: [49450, 545500], married: [98900, 613700] },
  2027: { single: [51050, 563200], married: [102100, 633600] },
};
const ORDINARY_RATES = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
export function defaultCapitalGainsYear(date = new Date()): CapitalGainsYear {
  return date.getUTCFullYear() >= 2027 ? 2027 : 2026;
}
const nonnegative = (v: number) => Number.isFinite(v) ? Math.max(0, v) : 0;
const cents = (v: number) => Math.round(v * 100) / 100;

export function calculateCapitalGains(vals: CapitalGainsInputs): CapitalGainsResults {
  const totalGain = cents(nonnegative(vals.salePrice) - nonnegative(vals.purchasePrice));
  const income = nonnegative(vals.taxableIncome);
  const taxYear = vals.taxYear === 2027 ? 2027 : 2026;
  const status = vals.filingStatus === 'married' ? 'married' : 'single';
  const short = vals.holdingPeriod === 'short';
  const taxType = totalGain <= 0 ? 'No positive gain' : short ? 'Short-term ordinary income' : 'Long-term capital gains';
  const limits = short ? TAX_TABLES[taxYear].brackets[status] : LTCG[taxYear][status];
  const rates = short ? ORDINARY_RATES : [0, 0.15, 0.20];
  // Tax only the additional gain as it crosses the applicable bands.
  const additionalTax = rates.reduce((tax, rate, i) => {
    const bottom = i === 0 ? 0 : limits[i - 1];
    const top = limits[i] ?? Infinity;
    const slice = Math.max(0, Math.min(income + Math.max(0, totalGain), top) - Math.max(income, bottom));
    return tax + slice * rate;
  }, 0);
  const taxOwed = cents(additionalTax);
  return { totalGain, taxOwed, netProfit: cents(totalGain - taxOwed),
    taxRateApplied: totalGain > 0 ? Number((taxOwed / totalGain * 100).toFixed(2)) : 0,
    taxType, taxYear };
}
