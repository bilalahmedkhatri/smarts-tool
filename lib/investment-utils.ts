export interface InvestmentInputs {
  initialInvestment: number;
  monthlyContribution: number;
  years: number;
  expectedReturn: number;
  compoundingFrequency: 'monthly' | 'annually';
}

export interface YearData {
  year: number;
  balance: number;
  totalContributions: number;
  totalInterest: number;
}

export interface InvestmentResults {
  endBalance: number;
  totalContributions: number;
  totalInterest: number;
  yearlyBreakdown: YearData[];
}

export function calculateInvestment(inputs: InvestmentInputs): InvestmentResults {
  const { initialInvestment, monthlyContribution, years, expectedReturn, compoundingFrequency } = inputs;
  
  const r = expectedReturn / 100;
  const n = compoundingFrequency === 'monthly' ? 12 : 1;
  const totalMonths = years * 12;
  
  const yearlyBreakdown: YearData[] = [];
  let currentBalance = initialInvestment;
  let totalContributions = initialInvestment;
  
  // Year 0
  yearlyBreakdown.push({
    year: 0,
    balance: initialInvestment,
    totalContributions: initialInvestment,
    totalInterest: 0,
  });

  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      // Add monthly contribution
      currentBalance += monthlyContribution;
      totalContributions += monthlyContribution;
      
      // Apply monthly interest (simplified compounding)
      const monthlyRate = r / 12;
      currentBalance *= (1 + monthlyRate);
    }
    
    yearlyBreakdown.push({
      year,
      balance: Math.round(currentBalance),
      totalContributions: Math.round(totalContributions),
      totalInterest: Math.round(currentBalance - totalContributions),
    });
  }

  return {
    endBalance: Math.round(currentBalance),
    totalContributions: Math.round(totalContributions),
    totalInterest: Math.round(currentBalance - totalContributions),
    yearlyBreakdown,
  };
}
