import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rothEligibility } from '../lib/tax/retirement-limits.ts';
import { estimateStatePaycheck, supports2027 } from '../lib/tax/state-paycheck-2026.ts';
import { US_STATES_TAX_DATA } from '../lib/data/us-states-tax-2026.ts';
const roth=(year,age,status,compensation,magi,other=0)=>rothEligibility(year,age,status,compensation,magi,other);
test('Roth direct contribution age, compensation and combined IRA limits',()=>{
  assert.equal(roth(2026,49,'single-or-hoh',9000,50000).eligible,7500);
  assert.equal(roth(2027,50,'single-or-hoh',9000,50000).eligible,8600);
  assert.equal(roth(2027,50,'single-or-hoh',1500,50000,1000).eligible,500);
  assert.equal(roth(2027,50,'single-or-hoh',0,50000).eligible,0);
});
test('Roth 2026/27 income ranges and published worksheet rounding; IRA contribution subtraction happens after phaseout',()=>{
  assert.equal(roth(2026,49,'single-or-hoh',200000,160500,2000).eligible,3750);
  assert.equal(roth(2027,49,'single-or-hoh',200000,160500,2000).eligible,5500);
  assert.equal(roth(2026,49,'joint-or-surviving',100000,247000).eligible,3750);
  assert.equal(roth(2027,49,'joint-or-surviving',100000,255000).eligible,3750);
  assert.equal(roth(2027,49,'single-or-hoh',100000,172999).eligible,200);
  assert.equal(roth(2027,49,'single-or-hoh',100000,173000).eligible,0);
  assert.equal(roth(2027,49,'separate-lived-together',100000,10000).eligible,0);
  assert.equal(roth(2027,49,'separate-lived-apart',100000,10000).eligible,7500);
});
const result=(slug,year,gross,filingStatus='single')=>estimateStatePaycheck({annualSalary:gross,payFrequency:26,filingStatus,stateInfo:US_STATES_TAX_DATA.find(x=>x.slug===slug),taxYear:year});
test('2027 official NE worksheet, IN exemptions, KY standard deduction and NC enacted rate',()=>{
  assert.equal(result('nebraska',2027,75000).stateTax.toFixed(2),'2280.84');
  assert.equal(result('nebraska',2027,75000,'married').stateTax.toFixed(2),'1569.34');
  assert.equal(result('indiana',2027,75000).stateTax.toFixed(2),'2146.00');
  assert.equal(result('kentucky',2027,75000).stateTax.toFixed(2),'2503.55');
  assert.equal(result('north-carolina',2027,75000).stateTax.toFixed(2),'2172.53');
});
test('2027 federal Social Security and annual liability; unsupported states cannot silently pick 2027',()=>{
  assert.equal(result('indiana',2027,200000).socialSecurityTax.toFixed(2),'11922.60');
  assert.equal(result('indiana',2027,100000).federalTax.toFixed(2),'12889.50');
  assert.ok(!supports2027('texas'));
  assert.throws(()=>result('texas',2027,75000),/not reviewed/);
  assert.equal(result('kentucky',2027,0).stateTax,0);
});
