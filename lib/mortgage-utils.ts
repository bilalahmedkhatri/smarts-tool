export interface MortgageInputs {
  homePrice: number;
  downPayment: number;
  loanTermYears: number;
  interestRate: number;
  propertyTaxYearly: number;
  homeInsuranceYearly: number;
  hoaFeesMonthly: number;
}

export interface MortgageOutputs {
  principalAndInterest: number;
  propertyTaxMonthly: number;
  homeInsuranceMonthly: number;
  hoaFeesMonthly: number;
  totalMonthlyPayment: number;
  totalPrincipal: number;
  totalInterest: number;
  totalCost: number;
}

export interface AmortizationRow {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  totalInterest: number;
  balance: number;
}

export function calculateMortgage(inputs: MortgageInputs): MortgageOutputs {
  const {
    homePrice,
    downPayment,
    loanTermYears,
    interestRate,
    propertyTaxYearly,
    homeInsuranceYearly,
    hoaFeesMonthly,
  } = inputs;

  const loanAmount = homePrice - downPayment;
  const numberOfPayments = loanTermYears * 12;
  const monthlyInterestRate = interestRate / 100 / 12;

  let principalAndInterest = 0;
  if (monthlyInterestRate === 0) {
    principalAndInterest = loanAmount / numberOfPayments;
  } else {
    principalAndInterest =
      (loanAmount *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  }

  // Handle case where loan amount is 0 or less
  if (loanAmount <= 0) {
    principalAndInterest = 0;
  }

  const propertyTaxMonthly = propertyTaxYearly / 12;
  const homeInsuranceMonthly = homeInsuranceYearly / 12;

  const totalMonthlyPayment =
    principalAndInterest + propertyTaxMonthly + homeInsuranceMonthly + hoaFeesMonthly;

  const totalInterest = (principalAndInterest * numberOfPayments) - loanAmount;
  const totalCost = homePrice + totalInterest;

  return {
    principalAndInterest,
    propertyTaxMonthly,
    homeInsuranceMonthly,
    hoaFeesMonthly,
    totalMonthlyPayment,
    totalPrincipal: loanAmount,
    totalInterest: Math.max(0, totalInterest), // ensure it's not negative if loanAmount <= 0
    totalCost,
  };
}

export function calculateAmortizationSchedule(inputs: MortgageInputs): AmortizationRow[] {
  const {
    homePrice,
    downPayment,
    loanTermYears,
    interestRate,
  } = inputs;

  let balance = homePrice - downPayment;
  if (balance <= 0) return [];

  const numberOfPayments = loanTermYears * 12;
  const monthlyInterestRate = interestRate / 100 / 12;
  const schedule: AmortizationRow[] = [];
  
  let principalAndInterest = 0;
  if (monthlyInterestRate === 0) {
    principalAndInterest = balance / numberOfPayments;
  } else {
    principalAndInterest =
      (balance *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments))) /
      (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
  }

  let totalInterestCum = 0;
  let currentYear = new Date().getFullYear();

  for (let month = 1; month <= numberOfPayments; month++) {
    const interestPayment = balance * monthlyInterestRate;
    let principalPayment = principalAndInterest - interestPayment;

    // Handle the last payment rounding
    if (month === numberOfPayments || balance < principalPayment) {
      principalPayment = balance;
    }

    totalInterestCum += interestPayment;
    balance -= principalPayment;

    // ensure no negative balance due to float precision
    if (balance < 0) balance = 0;

    schedule.push({
      month,
      year: currentYear + Math.floor((month - 1) / 12),
      payment: principalAndInterest,
      principal: principalPayment,
      interest: interestPayment,
      totalInterest: totalInterestCum,
      balance: balance,
    });
  }

  return schedule;
}
