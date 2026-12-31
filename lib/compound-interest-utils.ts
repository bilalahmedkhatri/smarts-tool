export type CompoundingFrequency = 'daily' | 'monthly' | 'quarterly' | 'annually';

export interface CompoundInterestInputs {
  initialInvestment: number;
  monthlyContribution: number;
  interestRate: number;
  years: number;
  compoundingFrequency: CompoundingFrequency;
}

export interface YearData {
  year: number;
  balance: number;
  totalContributions: number;
  totalInterest: number;
}

export interface CompoundInterestResults {
  endBalance: number;
  totalContributions: number;
  totalInterest: number;
  yearlyBreakdown: YearData[];
}

const FREQ_MAP: Record<CompoundingFrequency, number> = {
  daily: 365,
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

const finite = (value: number, fallback = 0) => Number.isFinite(value) ? value : fallback;
const cents = (value: number) => Math.round(value * 100) / 100;

export function normalizeCompoundInputs(inputs: CompoundInterestInputs): CompoundInterestInputs {
  return {
    initialInvestment: Math.max(0, finite(inputs.initialInvestment)),
    monthlyContribution: Math.max(0, finite(inputs.monthlyContribution)),
    interestRate: Math.min(100, Math.max(0, finite(inputs.interestRate))),
    years: Math.min(50, Math.max(0, Math.floor(finite(inputs.years)))),
    compoundingFrequency: Object.prototype.hasOwnProperty.call(FREQ_MAP, inputs.compoundingFrequency) ? inputs.compoundingFrequency : 'monthly',
  };
}

export function calculateCompoundInterest(raw: CompoundInterestInputs): CompoundInterestResults {
  const { initialInvestment, monthlyContribution, interestRate, years, compoundingFrequency } = normalizeCompoundInputs(raw);
  const n = FREQ_MAP[compoundingFrequency];
  // Equivalent monthly rate derived from nominal annual rate and selected frequency.
  // Deposits occur at each month's end; nonmonthly crediting is an approximation.
  const monthlyRate = Math.expm1(Math.log1p(interestRate / 100 / n) * n / 12);
  let currentBalance = initialInvestment;
  let totalContrib = initialInvestment;
  const snapshot = (year: number): YearData => ({
    year, balance: cents(currentBalance), totalContributions: cents(totalContrib),
    totalInterest: cents(currentBalance - totalContrib),
  });
  const yearlyBreakdown = [snapshot(0)];
  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      currentBalance = currentBalance * (1 + monthlyRate) + monthlyContribution;
      totalContrib += monthlyContribution;
    }
    yearlyBreakdown.push(snapshot(year));
  }
  return {
    endBalance: cents(currentBalance),
    totalContributions: cents(totalContrib),
    totalInterest: cents(currentBalance - totalContrib),
    yearlyBreakdown,
  };
}
