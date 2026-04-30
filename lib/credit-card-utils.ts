export interface CreditCardInputs {
  balance: number;
  apr: number;
  monthlyPayment: number;
}

export interface CreditCardResults {
  monthsToPayOff: number;
  totalInterest: number;
  totalPaid: number;
  isPayoffPossible: boolean;
  requiredPaymentForTarget?: {
    months: number;
    payment: number;
  }[];
}

export function calculateCreditCardPayoff(inputs: CreditCardInputs): CreditCardResults {
  const { balance, apr, monthlyPayment } = inputs;
  
  const monthlyRate = apr / 100 / 12;
  
  // Check if payment covers interest
  if (balance > 0 && monthlyPayment <= balance * monthlyRate) {
    return {
      monthsToPayOff: Infinity,
      totalInterest: Infinity,
      totalPaid: Infinity,
      isPayoffPossible: false,
    };
  }

  let currentBalance = balance;
  let months = 0;
  let totalInterest = 0;

  if (balance > 0) {
    while (currentBalance > 0 && months < 600) { // Limit to 50 years
      const interestForMonth = currentBalance * monthlyRate;
      totalInterest += interestForMonth;
      
      const principalForMonth = monthlyPayment - interestForMonth;
      currentBalance -= principalForMonth;
      
      if (currentBalance < 0) currentBalance = 0;
      months++;
    }
  }

  // Calculate required payments for typical targets (12, 24, 36 months)
  const targets = [12, 24, 36, 48, 60];
  const requiredPayments = targets.map(t => {
    let p = 0;
    if (monthlyRate === 0) {
      p = balance / t;
    } else {
      p = (balance * monthlyRate * Math.pow(1 + monthlyRate, t)) / (Math.pow(1 + monthlyRate, t) - 1);
    }
    return { months: t, payment: Math.round(p * 100) / 100 };
  });

  return {
    monthsToPayOff: months,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPaid: Math.round((balance + totalInterest) * 100) / 100,
    isPayoffPossible: true,
    requiredPaymentForTarget: requiredPayments,
  };
}
