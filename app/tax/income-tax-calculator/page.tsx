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
    answer: 'The standard deduction reduces your taxable income. For 2026, it is $15,000 for single filers and $30,000 for married filing jointly, which lowers your overall tax bill.',
  },
  {
    question: 'Why is my paycheck less than my salary?',
    answer: 'Your paycheck is reduced by federal and state income taxes, Social Security (6.2%), Medicare (1.45%), and pre-tax deductions like health insurance and 401k contributions.',
  },
];

export const metadata: Metadata = {
  title: 'Salary Tax Calculator 2025 | Free US Take-Home Pay Estimator',
  description: 'Calculate your US take-home pay for 2025. Includes federal tax, state tax, Social Security, and Medicare. Get a detailed monthly and bi-weekly breakdown.',
  keywords: ['salary calculator', 'tax calculator 2025', 'take home pay', 'net income calculator', 'federal tax calculator'],
  alternates: {
    canonical: '/tax/income-tax-calculator',
  },
  openGraph: {
    title: 'Salary Tax Calculator 2025 | Free US Take-Home Pay Estimator',
    description: 'Calculate your US take-home pay for 2025 with our free estimator.',
    url: '/tax/income-tax-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Income Tax Calculator"
        description="Calculate your US take-home pay for 2025 including federal and state taxes."
        url="/tax/income-tax-calculator"
      />
      <TaxPage />
      <TaxRelatedCalculators currentPath="/tax/income-tax-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
