import { verifiedContact } from './site-contact';

export const SITE_URL = 'https://www.e-sahulat.com';

export const canonicalRoutes = [
  { path: '/', title: 'SmartTools', priority: 1.0 },
  { path: '/loans/mortgage-calculator', title: 'Mortgage Calculator', priority: 0.9 },
  { path: '/loans/auto-loan-calculator', title: 'Auto Loan Calculator', priority: 0.9 },
  { path: '/loans/personal-loan-calculator', title: 'Personal Loan Calculator', priority: 0.8 },
  { path: '/loans/refinance-calculator', title: 'Mortgage Refinance Calculator', priority: 0.8 },
  { path: '/loans/loan-comparison', title: 'Loan Comparison Calculator', priority: 0.8 },
  { path: '/loans/debt-consolidation-calculator', title: 'Debt Consolidation Calculator', priority: 0.8 },
  { path: '/loans/debt-to-income-calculator', title: 'Debt-to-Income Ratio Calculator', priority: 0.8 },
  { path: '/loans/611-credit-score-auto-loan-calculator', title: '611 Credit Score Auto Loan Calculator', priority: 0.7 },
  { path: '/loans/student-loan-calculator', title: 'Student Loan Calculator', priority: 0.8 },
  { path: '/loans/student-loan-forgiveness', title: 'Student Loan Forgiveness Calculator', priority: 0.8 },
  { path: '/loans/student-loan-refinance', title: 'Student Loan Refinance Calculator', priority: 0.8 },
  { path: '/credit/credit-card-payoff-calculator', title: 'Credit Card Payoff Calculator', priority: 0.9 },
  { path: '/credit/balance-transfer-calculator', title: 'Balance Transfer Calculator', priority: 0.8 },
  { path: '/credit/credit-score-loan-calculator', title: 'Loan Calculator by Credit Score', priority: 0.8 },
  { path: '/credit/credit-utilization-calculator', title: 'Credit Utilization Calculator', priority: 0.8 },
  { path: '/tax/income-tax-calculator', title: 'Salary Tax Calculator 2025', priority: 0.9 },
  { path: '/tax/capital-gains-tax-calculator', title: 'Capital Gains Tax Calculator', priority: 0.8 },
  { path: '/tax/paycheck-calculator', title: 'Paycheck Calculator', priority: 0.8 },
  { path: '/investing/retirement-calculator', title: 'Retirement Calculator', priority: 0.9 },
  { path: '/investing/401k-calculator', title: '401k Calculator', priority: 0.8 },
  { path: '/investing/retirement-opportunity-cost-calculator', title: 'Retirement Opportunity Cost Calculator', priority: 0.8 },
  { path: '/investing/compound-interest-calculator', title: 'Compound Interest Calculator - Daily, Monthly, Quarterly & Annual', priority: 0.8 },
  { path: '/investing/dividend-calculator', title: 'Dividend Calculator', priority: 0.8 },
  { path: '/investing/roth-ira-calculator', title: 'Roth IRA Calculator', priority: 0.8 },
  { path: '/health-tools/bmi', title: 'Free BMI Calculator', priority: 0.8 },
  { path: '/privacy', title: 'Privacy Policy', priority: 0.3 },
  { path: '/terms', title: 'Terms of Service', priority: 0.3 },
  { path: '/disclaimer', title: 'Disclaimer', priority: 0.3 },
  { path: '/en/blog', title: 'Financial Blog & Guides', priority: 0.85 },
  { path: '/contributors', title: 'Editorial Staff & Creators', priority: 0.6 },
  { path: '/contributors/ania-dmitri', title: 'Ania Dmitri – Contributor & Guest Writer', priority: 0.6 },
  { path: '/contributors/bilal-ahmed', title: 'Bilal Ahmed – Principal Financial Software Architect', priority: 0.6 },
  { path: '/contributors/ashaaz-ahmed', title: 'Ashaaz Ahmed – Quantitative Analyst & Modeling Lead', priority: 0.6 },
  { path: '/contributors/alexander-john', title: 'Alexander John – Senior Tax & Retirement Strategist', priority: 0.6 },
  { path: '/contributors/elena-rostova', title: 'Elena Rostova – Credit Systems & Debt Structuring Specialist', priority: 0.6 },
  { path: '/contributors/david-chen', title: 'David Chen – Mortgage & Lending Research Associate', priority: 0.6 },
  { path: '/write-for-us', title: 'Write for Us – Guest Post & Contributor Guidelines', priority: 0.6 },
  ...(verifiedContact ? [{ path: '/contact-us', title: 'Contact SmartTools', priority: 0.3 }] : []),
];

export const canonicalUrls = canonicalRoutes.map(({ path }) => new URL(path, SITE_URL).href);

