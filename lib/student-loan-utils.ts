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

// Forgiveness Utilities
export interface ForgivenessInputs {
  loanBalance: number;
  interestRate: number;
  annualIncome: number;
  familySize: number;
  state: 'conus' | 'alaska' | 'hawaii';
  plan: 'PSLF' | 'SAVE' | 'IDR';
}

export interface ForgivenessResults {
  monthlyPayment: number;
  totalPaid: number;
  amountForgiven: number;
  monthsToForgiveness: number;
}

export function calculateForgiveness(inputs: ForgivenessInputs): ForgivenessResults {
  const { loanBalance, annualIncome, familySize, state, plan } = inputs;
  
  // Poverty guidelines (approximate 2024 values)
  const povertyBase = state === 'alaska' ? 18810 : state === 'hawaii' ? 17310 : 15060;
  const povertyPerPerson = state === 'alaska' ? 6730 : state === 'hawaii' ? 6190 : 5380;
  const povertyGuideline = povertyBase + (familySize - 1) * povertyPerPerson;

  let monthlyPayment = 0;
  let monthsToForgiveness = 240; // Default for many IDR plans

  if (plan === 'SAVE') {
    // SAVE plan: 10% of discretionary income (income above 225% of poverty guideline)
    // NOTE: For undergraduate loans it's 5%, for graduate 10%. We'll assume 10% for simplicity or average.
    const discretionaryIncome = Math.max(0, annualIncome - (povertyGuideline * 2.25));
    monthlyPayment = (discretionaryIncome * 0.10) / 12;
    monthsToForgiveness = 240; // 20 years
  } else if (plan === 'PSLF') {
    // PSLF is usually paired with an IDR plan, but forgiveness happens after 120 payments
    const discretionaryIncome = Math.max(0, annualIncome - (povertyGuideline * 1.5));
    monthlyPayment = (discretionaryIncome * 0.10) / 12;
    monthsToForgiveness = 120; // 10 years
  } else {
    // Standard IDR (like IBR)
    const discretionaryIncome = Math.max(0, annualIncome - (povertyGuideline * 1.5));
    monthlyPayment = (discretionaryIncome * 0.15) / 12;
    monthsToForgiveness = 300; // 25 years
  }

  const monthlyRate = inputs.interestRate / 100 / 12;
  let balance = loanBalance;
  let totalPaid = 0;

  for (let i = 0; i < monthsToForgiveness; i++) {
    const interest = balance * monthlyRate;
    totalPaid += monthlyPayment;
    
    // In SAVE, unpaid interest is subsidized
    const actualInterestToAdd = plan === 'SAVE' ? Math.min(interest, monthlyPayment) : interest;
    balance = balance + actualInterestToAdd - monthlyPayment;
    
    if (balance < 0) balance = 0;
  }

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalPaid: Math.round(totalPaid * 100) / 100,
    amountForgiven: Math.round(Math.max(0, balance) * 100) / 100,
    monthsToForgiveness,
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
