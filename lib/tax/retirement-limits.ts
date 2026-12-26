export type RetirementYear = 2026 | 2027;
// IRS Notice 2025-67 and Notice 2026-66:
// https://www.irs.gov/irb/2025-49_IRB
// https://www.irs.gov/irb/2026-48_irb
export const RETIREMENT_LIMITS = {
  2026: { ira: 7500, iraCatchUp: 1100, employee: 24500, catchUp: 8000, ages60to63: 11250, plan: 72000, compensation: 360000 },
  2027: { ira: 7500, iraCatchUp: 1100, employee: 25500, catchUp: 8500, ages60to63: 11750, plan: 75000, compensation: 375000 },
} as const;

export function defaultRetirementYear(date = new Date()): RetirementYear {
  return date.getUTCFullYear() >= 2027 ? 2027 : 2026;
}

export function iraLimit(year: RetirementYear, ageAtYearEnd: number) {
  const limits = RETIREMENT_LIMITS[year];
  return limits.ira + (ageAtYearEnd >= 50 ? limits.iraCatchUp : 0);
}

export function employeeDeferralLimit(year: RetirementYear, ageAtYearEnd: number) {
  const limits = RETIREMENT_LIMITS[year];
  return limits.employee + (ageAtYearEnd >= 60 && ageAtYearEnd < 64
    ? limits.ages60to63 : ageAtYearEnd >= 50 ? limits.catchUp : 0);
}

/** Only a first-year warning; future years and actual plan eligibility are not modeled. */
export function retirementPlanWarnings(year: RetirementYear, age: number, salary: number, percent: number, matchPercent: number, matchLimit: number) {
  const limits = RETIREMENT_LIMITS[year];
  const employee = Math.max(0, salary * percent / 100);
  const employer = Math.max(0, salary * Math.min(percent, matchLimit) / 100 * matchPercent / 100);
  const maxEmployee = employeeDeferralLimit(year, age);
  const eligibleCatchUp = Math.min(Math.max(0, employee - limits.employee), maxEmployee - limits.employee);
  return {
    employee,
    employer,
    maxEmployee,
    exceedsEmployee: employee > maxEmployee || employee > salary,
    exceedsPlan: employee + employer - eligibleCatchUp > Math.min(limits.plan, Math.max(0, salary)),
    exceedsCompensation: salary > limits.compensation,
  };
}

export type RothFilingStatus = 'single-or-hoh' | 'joint-or-surviving' | 'separate-lived-apart' | 'separate-lived-together';
/** Direct regular Roth IRA contributions only. IRS Pub 590-A worksheet 2-2;
 * 2026/27 income ranges from IRS Notices 2025-67 and 2026-66.
 * Compensation is the amount available to this person's IRA, including eligible
 * spousal compensation only after the spouse's IRA contributions are accounted for.
 * Not a calculation of MAGI, conversions, rollover or employer SEP/SIMPLE contributions.
 */
export function rothEligibility(year: RetirementYear, age: number, filingStatus: RothFilingStatus, compensation: number, magi: number, traditional: number) {
  const general = iraLimit(year, age);
  const base = Math.min(general, Math.max(0, compensation));
  const [lower, width] = filingStatus === 'joint-or-surviving'
    ? [year === 2027 ? 250000 : 242000, 10000]
    : filingStatus === 'separate-lived-together' ? [0, 10000] : [year === 2027 ? 158000 : 153000, 15000];
  const remaining = Math.max(0, base - Math.max(0, traditional));
  const incomeLimit = magi >= lower + width ? 0 : magi <= lower ? base
    : Math.max(200, Math.ceil(base * (lower + width - magi) / width / 10 - 1e-10) * 10);
  return { general, compensationLimit: base, incomeLimit: Math.min(base, incomeLimit),
    eligible: Math.max(0, Math.min(remaining, incomeLimit)), lower, upper: lower + width };
}
