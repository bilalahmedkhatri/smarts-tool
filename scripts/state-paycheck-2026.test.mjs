import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estimateStatePaycheck2026 } from '../lib/tax/state-paycheck-2026.ts';

const texas = { hasIncomeTax: false, standardDeductionSingle: 0, estimatedEffectiveRate: 0 };
const estimate = (annualSalary, filingStatus = 'single', payFrequency = 26, stateInfo = texas) =>
  estimateStatePaycheck2026({ annualSalary, payFrequency, filingStatus, stateInfo });

test('Texas single filer: $100k gives $3,045.38 per biweekly paycheck', () => {
  const result = estimate(100_000);
  assert.equal(result.federalTax, 13_170);
  assert.equal(result.fica, 7_650);
  assert.equal(result.stateTax, 0);
  assert.equal(result.netAnnual, 79_180);
  assert.equal(result.netPerPaycheck.toFixed(2), '3045.38');
});

test('joint filers use the 2026 joint standard deduction and brackets', () => {
  const result = estimate(100_000, 'married', 12);
  assert.equal(result.federalTax, 7_640);
  assert.equal(result.netPerPaycheck.toFixed(2), '7059.17');
});

test('2026 Social Security caps at $184,500 while Medicare continues', () => {
  assert.equal(estimate(184_499).socialSecurityTax.toFixed(2), '11438.94');
  assert.equal(estimate(184_500).socialSecurityTax, 11_439);
  const result = estimate(190_000);
  assert.equal(result.socialSecurityTax, 11_439);
  assert.equal(result.medicareTax, 2_755);
});

test('Additional Medicare estimates annual liability with the applicable filing threshold', () => {
  assert.equal(estimate(200_000).additionalMedicareTax, 0);
  assert.equal(estimate(210_000).additionalMedicareTax.toFixed(2), '90.00');
  assert.equal(estimate(250_000, 'married').additionalMedicareTax, 0);
  assert.equal(estimate(260_000, 'married').additionalMedicareTax.toFixed(2), '90.00');
});

test('upper marginal brackets match published IRS base taxes and do not create jumps', () => {
  assert.equal(estimate(217_875).federalTax.toFixed(2), '41024.00');
  assert.equal(estimate(217_876).federalTax.toFixed(2), '41024.32');
  assert.equal(estimate(272_326).federalTax.toFixed(2), '58448.35');
  assert.equal(estimate(656_701).federalTax.toFixed(2), '192979.62');
  assert.equal(estimate(800_901, 'married').federalTax.toFixed(2), '206583.87');
});

test('preserves the state estimate and applies it to take-home pay', () => {
  const stateInfo = { hasIncomeTax: true, standardDeductionSingle: 5_000, estimatedEffectiveRate: 0.04 };
  const result = estimate(100_000, 'single', 26, stateInfo);
  assert.equal(result.stateTax, 3_800);
  assert.equal(result.zeroTaxDifference, 3_800);
  assert.equal(result.netAnnual, 75_380);
});

test('zero wages and cleared fields do not produce NaN or negative tax', () => {
  for (const annualSalary of [0, -1, NaN, Infinity]) {
    const result = estimate(annualSalary, 'single', 0);
    assert.equal(result.effectiveRate, 0);
    assert.equal(result.netPerPaycheck, 0);
  }
  assert.equal(estimate(100_000, 'single', 0).netPerPaycheck, estimate(100_000).netPerPaycheck);
});

import { estimateNationalPaycheck, defaultPaycheckYear } from '../lib/tax/national-paycheck.ts';

const national = (annualSalary, taxYear = 2026, filingStatus = 'single', payFrequency = 26) =>
  estimateNationalPaycheck({ annualSalary, payFrequency, filingStatus, taxYear });

test('national annualized estimate matches Texas 2026 for $75,000', () => {
  const n = national(75_000);
  const s = estimate(75_000);
  assert.equal(n.federalTaxPerPaycheck.toFixed(2), '295.00');
  assert.equal(n.ficaPerPaycheck.toFixed(2), '220.67');
  assert.equal(n.netPerPaycheck.toFixed(2), '2368.94');
  assert.equal(n.netPerPaycheck, s.netPerPaycheck);
  assert.equal(national(100_000).netPerPaycheck.toFixed(2), '3045.38');
});
test('2027 federal-only planning fixture and rollover', () => {
  const n = national(75_000, 2027);
  assert.equal(n.federalTaxPerPaycheck.toFixed(2), '284.21');
  assert.equal(n.netPerPaycheck.toFixed(2), '2379.73');
  assert.equal(defaultPaycheckYear(new Date('2026-12-31T23:59:59Z')), 2026);
  assert.equal(defaultPaycheckYear(new Date('2027-01-01T00:00:00Z')), 2027);
});
test('national 2026 and 2027 wage caps, Medicare and invalid amounts', () => {
  for (const [year,base] of [[2026,184500],[2027,192300]]) {
    const lower = national(base,year);
    const upper = national(base+1,year);
    assert.equal((lower.ficaPerPaycheck*26 - base*.0145).toFixed(2),(base*.062).toFixed(2));
    assert.equal(((upper.ficaPerPaycheck-lower.ficaPerPaycheck)*26).toFixed(4),'0.0145');
    assert.equal(national(0,year).netPerPaycheck,0);
    assert.equal(national(NaN,year).netPerPaycheck,0);
    assert.equal(national(75000,year,'single',0).netPerPaycheck,national(75000,year).netPerPaycheck);
  }
});
