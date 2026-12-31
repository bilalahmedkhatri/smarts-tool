export interface StudentLoanInputs {
  loanAmount: number;
  interestRate: number;
  loanTermYears: number;
  extraPaymentMonthly: number;
}

export interface StudentLoanResults {
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
  monthsToPayOff: number;
  totalInterestWithExtra: number;
  totalCostWithExtra: number;
  monthsToPayOffWithExtra: number;
  interestSavings: number;
  timeSavingsMonths: number;
}

export function calculateStudentLoanPayment(inputs: StudentLoanInputs): StudentLoanResults {
  const { loanAmount, interestRate, loanTermYears, extraPaymentMonthly } = inputs;
  
  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = loanTermYears * 12;

  if (!loanAmount || loanAmount <= 0 || !numberOfPayments || numberOfPayments <= 0) {
    return {
      monthlyPayment: 0,
      totalInterest: 0,
      totalCost: 0,
      monthsToPayOff: 0,
      totalInterestWithExtra: 0,
      totalCostWithExtra: 0,
      monthsToPayOffWithExtra: 0,
      interestSavings: 0,
      timeSavingsMonths: 0,
    };
  }
  
  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / numberOfPayments;
  } else {
    monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  }

  // Standard calculation
  const totalCost = monthlyPayment * numberOfPayments;
  const totalInterest = totalCost - loanAmount;

  // Calculation with extra payments
  let balance = loanAmount;
  let monthsWithExtra = 0;
  let totalInterestWithExtra = 0;
  
  if (loanAmount > 0) {
    while (balance > 0 && monthsWithExtra < 600) { // Limit to 50 years to prevent infinite loop
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = (monthlyPayment + extraPaymentMonthly) - interestForMonth;
      
      totalInterestWithExtra += interestForMonth;
      
      if (balance <= principalForMonth) {
        balance = 0;
      } else {
        balance -= principalForMonth;
      }
      monthsWithExtra++;
    }
  }

  const totalCostWithExtra = loanAmount + totalInterestWithExtra;
  const interestSavings = Math.max(0, totalInterest - totalInterestWithExtra);
  const timeSavingsMonths = Math.max(0, numberOfPayments - monthsWithExtra);

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    monthsToPayOff: numberOfPayments,
    totalInterestWithExtra: Math.round(totalInterestWithExtra * 100) / 100,
    totalCostWithExtra: Math.round(totalCostWithExtra * 100) / 100,
    monthsToPayOffWithExtra: monthsWithExtra,
    interestSavings: Math.round(interestSavings * 100) / 100,
    timeSavingsMonths,
  };
}

// Conditional projection only: use payment and qualifying count confirmed by the servicer.
export type ForgivenessPlan = 'PSLF' | 'IBR20' | 'IBR25';

export interface ForgivenessInputs {
  loanBalance: number;
  interestRate: number;
  monthlyPayment: number;
  qualifyingPayments: number;
  plan: ForgivenessPlan;
  confirmed: boolean;
}

export interface ForgivenessResults {
  monthlyPayment: number;
  totalPaid: number;
  amountForgiven: number;
  monthsToForgiveness: number;
  monthsProjected: number;
}

export const FORGIVENESS_TERMS: Record<ForgivenessPlan, number> = {
  PSLF: 120, IBR20: 240, IBR25: 300,
};

export function calculateForgiveness(inputs: ForgivenessInputs): ForgivenessResults | null {
  const { loanBalance, interestRate, monthlyPayment, qualifyingPayments, plan, confirmed } = inputs;
  const term = FORGIVENESS_TERMS[plan];
  if (!confirmed || !term || !Number.isFinite(loanBalance) || loanBalance <= 0 ||
      !Number.isFinite(interestRate) || interestRate < 0 || interestRate > 100 ||
      !Number.isFinite(monthlyPayment) || monthlyPayment < 0 ||
      !Number.isInteger(qualifyingPayments) || qualifyingPayments < 0 || qualifyingPayments > term) {
    return null;
  }

  // Single loan, no existing unpaid interest, constant payment and simple interest.
  // Accrued interest is paid before principal; no subsidy or capitalization is modeled.
  const monthsToForgiveness = term - qualifyingPayments;
  let principal = loanBalance;
  let unpaidInterest = 0;
  let totalPaid = 0;
  let monthsProjected = 0;
  while (principal + unpaidInterest > 0.000001 && monthsProjected < monthsToForgiveness) {
    unpaidInterest += principal * interestRate / 1200;
    const payment = Math.min(monthlyPayment, principal + unpaidInterest);
    const interestPaid = Math.min(unpaidInterest, payment);
    unpaidInterest -= interestPaid;
    principal = Math.max(0, principal - (payment - interestPaid));
    totalPaid += payment;
    monthsProjected++;
  }
  const round = (v: number) => Math.round(v * 100) / 100;
  return {
    monthlyPayment, totalPaid: round(totalPaid),
    amountForgiven: round(principal + unpaidInterest), monthsToForgiveness, monthsProjected,
  };
}

// Refinance Utilities
export interface RefinanceInputs {
  currentBalance: number;
  currentRate: number;
  remainingTermMonths: number;
  newRate: number;
  newTermYears: number;
}

export interface RefinanceResults {
  currentMonthlyPayment: number;
  newMonthlyPayment: number;
  monthlySavings: number;
  totalCurrentInterest: number;
  totalNewInterest: number;
  totalInterestSavings: number;
}

export function calculateRefinance(inputs: RefinanceInputs): RefinanceResults {
  const { currentBalance, currentRate, remainingTermMonths, newRate, newTermYears } = inputs;

  const currentMonthlyRate = currentRate / 100 / 12;
  let currentMonthlyPayment = 0;
  if (currentMonthlyRate === 0) {
    currentMonthlyPayment = currentBalance / remainingTermMonths;
  } else {
    currentMonthlyPayment = (currentBalance * currentMonthlyRate * Math.pow(1 + currentMonthlyRate, remainingTermMonths)) / (Math.pow(1 + currentMonthlyRate, remainingTermMonths) - 1);
  }

  const newMonthlyRate = newRate / 100 / 12;
  const newNumberOfPayments = newTermYears * 12;
  let newMonthlyPayment = 0;
  if (newMonthlyRate === 0) {
    newMonthlyPayment = currentBalance / newNumberOfPayments;
  } else {
    newMonthlyPayment = (currentBalance * newMonthlyRate * Math.pow(1 + newMonthlyRate, newNumberOfPayments)) / (Math.pow(1 + newMonthlyRate, newNumberOfPayments) - 1);
  }

  const totalCurrentInterest = (currentMonthlyPayment * remainingTermMonths) - currentBalance;
  const totalNewInterest = (newMonthlyPayment * newNumberOfPayments) - currentBalance;

  return {
    currentMonthlyPayment: Math.round(currentMonthlyPayment * 100) / 100,
    newMonthlyPayment: Math.round(newMonthlyPayment * 100) / 100,
    monthlySavings: Math.round((currentMonthlyPayment - newMonthlyPayment) * 100) / 100,
    totalCurrentInterest: Math.round(totalCurrentInterest * 100) / 100,
    totalNewInterest: Math.round(totalNewInterest * 100) / 100,
    totalInterestSavings: Math.round((totalCurrentInterest - totalNewInterest) * 100) / 100,
  };
}
