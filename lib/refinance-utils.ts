export interface RefinanceInputs {
  currentBalance: number;
  currentRate: number;
  currentPayment: number;
  newRate: number;
  newTermYears: number;
  refiCosts: number;
}

export interface RefinanceResults {
  newMonthlyPayment: number;
  monthlySavings: number;
  totalNewInterest: number;
  totalInterestSavings: number;
  breakEvenMonths: number;
  netSavings: number; // After costs
}

export function calculateRefinance(inputs: RefinanceInputs): RefinanceResults {
  const { currentBalance, currentRate, currentPayment, newRate, newTermYears, refiCosts } = inputs;

  const newMonthlyRate = newRate / 100 / 12;
  const numberOfPayments = newTermYears * 12;
  
  let newMonthlyPayment = 0;
  if (newMonthlyRate === 0) {
    newMonthlyPayment = currentBalance / numberOfPayments;
  } else {
    newMonthlyPayment = (currentBalance * newMonthlyRate * Math.pow(1 + newMonthlyRate, numberOfPayments)) / (Math.pow(1 + newMonthlyRate, numberOfPayments) - 1);
  }

  const monthlySavings = currentPayment - newMonthlyPayment;
  const breakEvenMonths = monthlySavings > 0 ? refiCosts / monthlySavings : Infinity;

  const totalNewInterest = (newMonthlyPayment * numberOfPayments) - currentBalance;
  
  // Total current interest remaining is harder without knowing remaining months,
  // but we can estimate based on current payment if we assume it's a standard mortgage.
  // For simplicity, we'll focus on the comparison of the NEW loan versus the current obligation.
  
  return {
    newMonthlyPayment: Math.round(newMonthlyPayment * 100) / 100,
    monthlySavings: Math.round(monthlySavings * 100) / 100,
    totalNewInterest: Math.round(totalNewInterest * 100) / 100,
    totalInterestSavings: 0, // Placeholder as we need current remaining interest
    breakEvenMonths: Math.round(breakEvenMonths * 10) / 10,
    netSavings: 0, // Placeholder
  };
}

// Improved version that takes remaining months for more accuracy
export interface RefinanceInputsAdvanced extends RefinanceInputs {
  remainingMonths: number;
}

export function calculateRefinanceAdvanced(inputs: RefinanceInputsAdvanced): RefinanceResults {
  const { currentBalance, currentRate, currentPayment, remainingMonths, newRate, newTermYears, refiCosts } = inputs;

  const results = calculateRefinance(inputs);
  
  const currentMonthlyRate = currentRate / 100 / 12;
  const totalCurrentInterestRemaining = (currentPayment * remainingMonths) - currentBalance;
  const totalInterestSavings = totalCurrentInterestRemaining - results.totalNewInterest;
  const netSavings = totalInterestSavings - refiCosts;

  return {
    ...results,
    totalInterestSavings: Math.round(totalInterestSavings * 100) / 100,
    netSavings: Math.round(netSavings * 100) / 100,
  };
}
