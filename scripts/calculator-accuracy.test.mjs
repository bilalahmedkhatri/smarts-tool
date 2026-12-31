import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateForgiveness } from '../lib/student-loan-utils.ts';
import { calculateCapitalGains } from '../lib/capital-gains-utils.ts';
import { calculateCompoundInterest } from '../lib/compound-interest-utils.ts';
import { calculateCreditCardPayoff, parseCreditCardInputs } from '../lib/credit-card-utils.ts';

const forgiveness = { loanBalance: 1000, interestRate: 0, monthlyPayment: 300, qualifyingPayments: 0, plan: 'PSLF', confirmed: true };
test('Forgiveness: no unsupported SAVE estimate or unconfirmed eligibility', () => {
  assert.equal(calculateForgiveness({...forgiveness, plan: 'SAVE'}), null);
  assert.equal(calculateForgiveness({...forgiveness, confirmed: false}), null);
  assert.equal(calculateForgiveness({...forgiveness, qualifyingPayments: 121}), null);
  assert.equal(calculateForgiveness({...forgiveness, loanBalance: 0}), null);
});
test('Forgiveness: final partial payment and no payments after payoff', () => {
  const result = calculateForgiveness(forgiveness);
  assert.equal(result.totalPaid, 1000);
  assert.equal(result.monthsProjected, 4);
  assert.equal(result.amountForgiven, 0);
});
test('Forgiveness: count credited months and do not compound unpaid interest', () => {
  const result = calculateForgiveness({...forgiveness, loanBalance: 30000, interestRate: 5, monthlyPayment: 0, qualifyingPayments: 108});
  assert.equal(result.monthsToForgiveness, 12);
  assert.equal(result.amountForgiven, 31500);
  assert.equal(calculateForgiveness({...forgiveness, plan: 'IBR20', qualifyingPayments: 235}).monthsToForgiveness, 5);
});
const gains = {purchasePrice: 10000, salePrice: 20000, holdingPeriod: 'long', taxableIncome: 45000, filingStatus: 'single', taxYear: 2026};
test('Capital gains: long-term gains cross 0% into 15% in 2026 and 2027', () => {
  assert.equal(calculateCapitalGains(gains).taxOwed, 832.5);
  assert.equal(calculateCapitalGains({...gains, taxYear: 2027}).taxOwed, 592.5);
  assert.equal(calculateCapitalGains({...gains, salePrice: 11000, taxableIncome: 48000}).taxOwed, 0);
});
test('Capital gains: married filing jointly and 15% / 20% boundary', () => {
  assert.equal(calculateCapitalGains({...gains, filingStatus: 'married', taxableIncome: 95000}).taxOwed, 915);
  assert.equal(calculateCapitalGains({...gains, taxableIncome: 540500}).taxOwed, 1750);
});
test('Capital gains: short-term progressive federal brackets', () => {
  assert.equal(calculateCapitalGains({...gains, taxableIncome: 48000, holdingPeriod: 'short'}).taxOwed, 1960);
  assert.equal(calculateCapitalGains({...gains, taxableIncome: 48000, holdingPeriod: 'short', taxYear: 2027}).taxOwed, 1797.5);
  assert.equal(calculateCapitalGains({...gains, salePrice: 9000}).taxOwed, 0);
});
const compound = {initialInvestment: 0, monthlyContribution: 100, interestRate: 12, years: 1, compoundingFrequency: 'monthly'};
test('Compound interest: monthly end-of-month deposits', () => {
  const result = calculateCompoundInterest(compound);
  assert.equal(result.endBalance, 1268.25);
  assert.equal(result.totalInterest, 68.25);
  assert.equal(result.totalContributions, 1200);
});
test('Compound interest: no interest and lump sum across all frequencies', () => {
  assert.equal(calculateCompoundInterest({...compound, interestRate: 0}).endBalance, 1200);
  for (const [frequency,n] of [['daily',365],['monthly',12],['quarterly',4],['annually',1]]) {
    const end = calculateCompoundInterest({...compound, initialInvestment:1000, monthlyContribution:0, compoundingFrequency:frequency}).endBalance;
    assert.ok(Math.abs(end - 1000 * (1 + 0.12/n)**n) <= 0.00501);
  }
  assert.equal(calculateCompoundInterest({...compound, years:0}).endBalance, 0);
});
test('Compound interest: invalid inputs are bounded', () => {
  assert.equal(calculateCompoundInterest({...compound, years:Infinity}).yearlyBreakdown.length, 1);
  assert.equal(calculateCompoundInterest({...compound, compoundingFrequency:'unknown'}).endBalance,1268.25);
});
test('Credit card: URL preserves zeros and handles invalid values', () => {
  const params = parseCreditCardInputs(new URLSearchParams('b=5000&r=0&p=250'));
  assert.deepEqual(params,{balance:5000,apr:0,monthlyPayment:250});
  const result = calculateCreditCardPayoff(params);
  assert.equal(result.monthsToPayOff,20);
  assert.equal(result.totalInterest,0);
  assert.equal(result.totalPaid,5000);
  assert.equal(parseCreditCardInputs(new URLSearchParams('b=0&r=bad&p=0')).balance,0);
  assert.equal(parseCreditCardInputs(new URLSearchParams('b=0&r=bad&p=0')).monthlyPayment,0);
});
test('Credit card: final partial payment, zero balance, non-amortizing and over horizon', () => {
  assert.equal(calculateCreditCardPayoff({balance:110,apr:0,monthlyPayment:100}).totalPaid,110);
  assert.equal(calculateCreditCardPayoff({balance:0,apr:12,monthlyPayment:0}).monthsToPayOff,0);
  assert.equal(calculateCreditCardPayoff({balance:1000,apr:12,monthlyPayment:10}).failureReason,'insufficient-payment');
  const slow = calculateCreditCardPayoff({balance:1000,apr:0,monthlyPayment:1});
  assert.equal(slow.isPayoffPossible,false);
  assert.equal(slow.failureReason,'over-horizon');
});
