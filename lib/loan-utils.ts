export interface LoanScenario {
  id: string;
  amount: number;
  interestRate: number;
  termYears: number;
  fees: number;
}

export interface LoanComparisonResult {
  monthlyPayment: number;
  totalInterest: number;
  totalCost: number;
  difference?: {
    monthly: number;
    total: number;
    interest: number;
  };
}

export function calculateLoan(loan: LoanScenario): LoanComparisonResult {
  const r = loan.interestRate / 100 / 12;
  const n = loan.termYears * 12;
  const P = loan.amount;

  let monthlyPayment = 0;
  if (r === 0) {
    monthlyPayment = P / n;
  } else {
    monthlyPayment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  const totalCost = (monthlyPayment * n) + loan.fees;
  const totalInterest = totalCost - P - loan.fees;

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
  };
}

export function compareLoans(a: LoanComparisonResult, b: LoanComparisonResult) {
  return {
    monthly: b.monthlyPayment - a.monthlyPayment,
    total: b.totalCost - a.totalCost,
    interest: b.totalInterest - a.totalInterest,
  };
}
