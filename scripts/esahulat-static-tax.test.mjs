import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateTax, defaultTaxYear } from '../lib/tax-utils.ts';
import { getStateTaxInfo } from '../lib/data/us-states-tax-2026.ts';
import { estimateStatePaycheck2026 } from '../lib/tax/state-paycheck-2026.ts';
import { iraLimit, employeeDeferralLimit, retirementPlanWarnings, defaultRetirementYear } from '../lib/tax/retirement-limits.ts';
import { getContributorBySlug } from '../lib/data/contributors.ts';
import { formatMoney } from '../context/SettingsContext.tsx';

const salary = (taxYear, extra = {}) => calculateTax({ taxYear, grossSalary: 100000, preTaxDeductions: 0, filingStatus: 'single', state: 'Texas', ...extra });
const rounded = value => Number(value.toFixed(2));
const state = (slug, filingStatus = 'single', annualSalary = 75000) =>
  estimateStatePaycheck2026({ annualSalary, filingStatus, payFrequency: 26, stateInfo: getStateTaxInfo(slug) });

test('2025–2027 actual taxable income, federal tax, FICA and annual net', () => {
  for (const [year, taxable, federal, net] of [[2025,84250,13449,78901],[2026,83900,13170,79180],[2027,83400,12889.50,79460.50]]) {
    const result = salary(year);
    assert.equal(result.taxableIncome, taxable);
    assert.equal(rounded(result.federalTax), federal);
    assert.equal(result.socialSecurityTax, 6200);
    assert.equal(result.medicareTax, 1450);
    assert.equal(result.ficaTax, 7650);
    assert.equal(rounded(result.netPay), net);
  }
});
test('deduction, FICA cap, additional Medicare, zero and invalid inputs', () => {
  const deducted = salary(2025,{preTaxDeductions:1000});
  assert.equal(deducted.preTaxDeductions,1000);
  assert.equal(deducted.taxableIncome,83250);
  assert.equal(deducted.ficaTax,7650);
  for (const [year,cap] of [[2025,176100],[2026,184500],[2027,192300]]) {
    assert.equal(rounded(salary(year,{grossSalary:cap+1}).socialSecurityTax),rounded(cap*.062));
    assert.equal(rounded(salary(year,{grossSalary:cap-1}).socialSecurityTax),rounded((cap-1)*.062));
  }
  assert.equal(salary(2026,{grossSalary:210000}).medicareTax,3135);
  assert.equal(salary(2026,{grossSalary:260000,filingStatus:'married'}).medicareTax,3860);
  assert.equal(salary(2026,{filingStatus:'married'}).federalTax,7640);
  for(const amount of [-5,NaN,Infinity,0]) {
    const result = salary(2026,{grossSalary:amount,preTaxDeductions:1000});
    assert.equal(result.netPay,0);
    assert.equal(result.effectiveTaxRate,0);
  }
  assert.equal(salary(2026,{preTaxDeductions:200000}).preTaxDeductions,100000);
  assert.equal(salary(2026,{state:'California'}).stateTax,4195); // explicitly illustrative
});
test('tax year rollover with no global preference change', () => {
  assert.equal(defaultTaxYear(new Date('2026-12-31T23:59:59Z')),2026);
  assert.equal(defaultTaxYear(new Date('2027-01-01T00:00:00Z')),2027);
  assert.equal(defaultRetirementYear(new Date('2027-01-01T00:00:00Z')),2027);
});
test('USD tax amounts override EUR/GBP without changing settings', () => {
  for (const currency of ['EUR','GBP']) {
    const preferences = { currency, numberFormat:'us',compactNumbers:false };
    assert.equal(formatMoney(78901,{...preferences,currency:'USD'}),'$78,901');
    assert.equal(formatMoney(79460.50,{...preferences,currency:'USD'},2),'$79,460.50');
    assert.notEqual(formatMoney(78901,preferences),'$78,901');
    assert.equal(preferences.currency,currency);
  }
});
test('2026 state schedules for $75k: annual and pay-frequency parity', () => {
  const expected = [['nebraska',2532.955,'4.55%'],['indiana',2183,'2.95%'],['kentucky',2507.4,'3.50%'],['north-carolina',2483.775,'3.99%']];
  for(const [slug,tax,rate] of expected) {
    const info=getStateTaxInfo(slug);
    assert.equal(info.topRate,rate);
    const result=state(slug);
    assert(Math.abs(result.stateTax-tax)<0.01);
    assert(Math.abs(result.statePerPaycheck*26-tax)<0.01);
    assert(Math.abs(result.zeroTaxDifference-tax)<0.01);
    assert.equal(state(slug,'single',0).stateTax,0);
  }
  assert.equal(getStateTaxInfo('nebraska').minimumWage,'$15.00/hr');
  assert.equal(rounded(state('indiana','married').stateTax),2153.5);
  assert.equal(rounded(state('kentucky','married').stateTax),2507.4);
  assert.equal(rounded(state('north-carolina','married').stateTax),1975.05);
});
test('IRA and 401(k) age-specific current year limits and separate employer warnings', () => {
  for (const year of [2026,2027]) {
    assert.equal(iraLimit(year,49),7500);
    assert.equal(iraLimit(year,50),8600);
  }
  for(const [year,base,ordinary,special] of [[2026,24500,32500,35750],[2027,25500,34000,37250]]) {
    assert.equal(employeeDeferralLimit(year,49),base);
    assert.equal(employeeDeferralLimit(year,50),ordinary);
    assert.equal(employeeDeferralLimit(year,60),special);
    assert.equal(employeeDeferralLimit(year,63),special);
    assert.equal(employeeDeferralLimit(year,64),ordinary);
    assert.equal(retirementPlanWarnings(year,49,100000,30,50,5).exceedsEmployee,true);
    assert.equal(retirementPlanWarnings(year,61,100000,30,50,5).exceedsEmployee,false);
    assert.equal(retirementPlanWarnings(year,49,100000,10,50,5).exceedsPlan,false);
    assert.equal(retirementPlanWarnings(year,49,500000,10,100,10).exceedsPlan,true);
  }
});
test('misleading contributor guide cards removed without removing calculator links', () => {
  for (const [slug,href] of [['bilal-ahmed','/tax/income-tax-calculator'],['elena-rostova','/tax/capital-gains-tax-calculator'],['david-chen','/credit/balance-transfer-calculator']]) {
    const profile=getContributorBySlug(slug);
    assert(!profile.works.some(work=>work.href===href));
    assert(profile.auditedTools.some(tool=>tool.href===href));
  }
});
