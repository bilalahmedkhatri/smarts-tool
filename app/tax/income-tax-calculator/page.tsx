import { Metadata } from 'next';
import TaxPage from '@/sections/salary-tax/TaxPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';

const faqs = [
  {
    question: 'What is the difference between gross and net pay?',
    answer: 'Gross pay is your total earnings before taxes and deductions. Net pay (take-home pay) is what remains after federal tax, state tax, Social Security, and Medicare are withheld.',
  },
  {
    question: 'How does the standard deduction affect my taxes?',
    answer: 'The standard deduction reduces your taxable income. For 2025 it is $15,750 single and $31,500 married filing jointly; for 2026, $16,100 and $32,200; for 2027, $16,600 and $33,200. Eligibility and filing status affect the actual deduction.',
  },
  {
    question: 'Why is my paycheck less than my salary?',
    answer: 'Your paycheck is reduced by federal and state income taxes, Social Security (6.2%), Medicare (1.45%), and pre-tax deductions like health insurance and 401k contributions.',
  },
];

export const metadata: Metadata = {
  title: 'Salary Tax Calculator 2025–2027 | Free US Take-Home Pay Estimator',
  description: 'Estimate US take-home pay for 2025, 2026 or 2027 using federal income tax, FICA and illustrative state tax. Get a detailed monthly and bi-weekly breakdown.',
  keywords: ['salary calculator', 'tax calculator 2025', 'tax calculator 2026', 'tax calculator 2027', 'take home pay', 'net income calculator', 'federal tax calculator'],
  alternates: {
    canonical: '/tax/income-tax-calculator',
  },
  openGraph: {
    title: 'Salary Tax Calculator 2025–2027 | Free US Take-Home Pay Estimator',
    description: 'Estimate US take-home pay for 2025, 2026 or 2027 with our free calculator.',
    url: '/tax/income-tax-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Income Tax Calculator"
        description="Estimate US take-home pay for 2025–2027 using federal rates and simplified state tax."
        url="/tax/income-tax-calculator"
      />
      <TaxPage />
      <TaxRelatedCalculators currentPath="/tax/income-tax-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
