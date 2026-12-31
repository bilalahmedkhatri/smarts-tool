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
  failureReason?: "invalid" | "insufficient-payment" | "over-horizon";
  requiredPaymentForTarget?: {
    months: number;
    payment: number;
  }[];
}

export const DEFAULT_CREDIT_CARD_INPUTS: CreditCardInputs = { balance: 5000, apr: 19.99, monthlyPayment: 250 };

export function parseCreditCardInputs(params: Pick<URLSearchParams, 'get'>): CreditCardInputs {
  const get = (key: string, fallback: number) => {
    const raw = params.get(key);
    if (raw === null || raw.trim() === '') return fallback;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 ? value : fallback;
  };
  return { balance: get('b', DEFAULT_CREDIT_CARD_INPUTS.balance),
    apr: get('r', DEFAULT_CREDIT_CARD_INPUTS.apr), monthlyPayment: get('p', DEFAULT_CREDIT_CARD_INPUTS.monthlyPayment) };
}

export function calculateCreditCardPayoff(inputs: CreditCardInputs): CreditCardResults {
  const { balance, apr, monthlyPayment } = inputs;
  const unavailable = (failureReason: CreditCardResults['failureReason']): CreditCardResults => ({
    monthsToPayOff: Infinity, totalInterest: Infinity, totalPaid: Infinity,
    isPayoffPossible: false, failureReason,
  });
  if (![balance, apr, monthlyPayment].every(v => Number.isFinite(v) && v >= 0)) return unavailable('invalid');
  const monthlyRate = apr / 1200;
  if (balance > 0 && monthlyPayment <= balance * monthlyRate) return unavailable('insufficient-payment');
  let currentBalance = balance;
  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  while (currentBalance > 0.000001 && months < 600) {
    const interestForMonth = currentBalance * monthlyRate;
    const amountDue = currentBalance + interestForMonth;
    const payment = Math.min(monthlyPayment, amountDue);
    totalInterest += interestForMonth;
    totalPaid += payment;
    currentBalance = Math.max(0, amountDue - payment);
    months++;
    if (!Number.isFinite(currentBalance) || !Number.isFinite(totalPaid)) return unavailable('invalid');
  }
  if (currentBalance > 0.000001) return unavailable('over-horizon');

  const requiredPayments = [12, 24, 36, 48, 60].map(t => {
    const p = monthlyRate === 0 ? balance / t : balance * monthlyRate / -Math.expm1(-t * Math.log1p(monthlyRate));
    return { months: t, payment: Math.ceil(p * 100 - 1e-8) / 100 };
  });
  const cents = (v: number) => Math.round(v * 100) / 100;
  return { monthsToPayOff: months, totalInterest: cents(totalInterest),
    totalPaid: cents(totalPaid), isPayoffPossible: true, requiredPaymentForTarget: requiredPayments };
}
