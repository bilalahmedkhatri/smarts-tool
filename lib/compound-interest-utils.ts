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

export function calculateCompoundInterest(inputs: CompoundInterestInputs): CompoundInterestResults {
  const { initialInvestment, monthlyContribution, interestRate, years, compoundingFrequency } = inputs;
  const r = interestRate / 100;
  const n = FREQ_MAP[compoundingFrequency];

  const yearlyBreakdown: YearData[] = [];
  let currentBalance = initialInvestment;
  let totalContrib = initialInvestment;

  yearlyBreakdown.push({
    year: 0,
    balance: initialInvestment,
    totalContributions: initialInvestment,
    totalInterest: 0,
  });

  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      currentBalance += monthlyContribution;
      totalContrib += monthlyContribution;
    }
    const annualMultiplier = Math.pow(1 + r / n, n);
    currentBalance *= annualMultiplier;

    yearlyBreakdown.push({
      year,
      balance: Math.round(currentBalance),
      totalContributions: Math.round(totalContrib),
      totalInterest: Math.round(currentBalance - totalContrib),
    });
  }

  return {
    endBalance: Math.round(currentBalance),
    totalContributions: Math.round(totalContrib),
    totalInterest: Math.round(currentBalance - totalContrib),
    yearlyBreakdown,
  };
}
