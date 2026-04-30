export interface RetirementInputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualReturn: number;
  inflationRate: number;
}

export interface RetirementResults {
  totalSavingsAtRetirement: number;
  totalSavingsInflationAdjusted: number;
  estimatedMonthlyIncome: number; // 4% rule
  totalContributions: number;
  totalInterestEarned: number;
  yearsToInvest: number;
}

export function calculateRetirement(inputs: RetirementInputs): RetirementResults {
  const {
    currentAge,
    retirementAge,
    currentSavings,
    monthlyContribution,
    annualReturn,
    inflationRate,
  } = inputs;

  const yearsToInvest = retirementAge - currentAge;
  const monthsToInvest = Math.max(0, yearsToInvest * 12);
  const monthlyReturn = annualReturn / 100 / 12;
  const monthlyInflation = inflationRate / 100 / 12;

  let balance = currentSavings;
  let totalContributions = currentSavings;

  for (let i = 0; i < monthsToInvest; i++) {
    const interest = balance * monthlyReturn;
    balance += interest + monthlyContribution;
    totalContributions += monthlyContribution;
  }

  // Adjusted for inflation (Present Value)
  const totalSavingsInflationAdjusted = balance / Math.pow(1 + (inflationRate / 100), yearsToInvest);

  // 4% Rule for monthly income
  const estimatedAnnualIncome = balance * 0.04;
  const estimatedMonthlyIncome = estimatedAnnualIncome / 12;

  return {
    totalSavingsAtRetirement: Math.round(balance * 100) / 100,
    totalSavingsInflationAdjusted: Math.round(totalSavingsInflationAdjusted * 100) / 100,
    estimatedMonthlyIncome: Math.round(estimatedMonthlyIncome * 100) / 100,
    totalContributions: Math.round(totalContributions * 100) / 100,
    totalInterestEarned: Math.round((balance - totalContributions) * 100) / 100,
    yearsToInvest,
  };
}
