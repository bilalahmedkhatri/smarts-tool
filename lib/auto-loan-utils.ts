export interface AutoLoanInputs {
  vehiclePrice: number;
  downPayment: number;
  tradeInValue: number;
  amountOwedOnTrade: number;
  interestRate: number;
  loanTermMonths: number;
  salesTaxRate: number;
}

export interface AutoLoanResults {
  monthlyPayment: number;
  totalLoanAmount: number;
  salesTaxAmount: number;
  totalInterest: number;
  totalCost: number; // Price + Interest + Tax
}

export function calculateAutoLoan(inputs: AutoLoanInputs): AutoLoanResults {
  const {
    vehiclePrice,
    downPayment,
    tradeInValue,
    amountOwedOnTrade,
    interestRate,
    loanTermMonths,
    salesTaxRate,
  } = inputs;

  const netTradeIn = tradeInValue - amountOwedOnTrade;
  const salesTaxAmount = (vehiclePrice - tradeInValue) * (salesTaxRate / 100);
  const totalLoanAmount = vehiclePrice - downPayment - netTradeIn + Math.max(0, salesTaxAmount);

  const monthlyRate = interestRate / 100 / 12;
  
  let monthlyPayment = 0;
  if (totalLoanAmount > 0) {
    if (monthlyRate === 0) {
      monthlyPayment = totalLoanAmount / loanTermMonths;
    } else {
      monthlyPayment = (totalLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTermMonths)) / (Math.pow(1 + monthlyRate, loanTermMonths) - 1);
    }
  }

  const totalInterest = (monthlyPayment * loanTermMonths) - totalLoanAmount;
  const totalCost = vehiclePrice + totalInterest + Math.max(0, salesTaxAmount);

  return {
    monthlyPayment: Math.round(monthlyPayment * 100) / 100,
    totalLoanAmount: Math.round(totalLoanAmount * 100) / 100,
    salesTaxAmount: Math.round(salesTaxAmount * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
  };
}
