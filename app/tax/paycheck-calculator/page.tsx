import { Metadata } from 'next';
import PaycheckPage from '@/sections/salary-tax/PaycheckPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';

const faqs = [
  {
    question: 'How much should I withhold from my paycheck?',
    answer: 'Use our paycheck calculator to estimate the right withholding amounts. Too little means a tax bill at filing; too much means a refund you could invest instead.',
  },
  {
    question: 'What deductions show up on my paycheck?',
    answer: 'Common deductions include federal income tax, state income tax, Social Security (6.2%), Medicare (1.45%), health insurance premiums, and 401k contributions.',
  },
  {
    question: 'Is my paycheck the same every pay period?',
    answer: 'Not necessarily. Overtime, bonuses, and pre-tax deduction changes can cause variation. Our calculator models different scenarios accurately.',
  },
];

export const metadata: Metadata = {
  title: 'Paycheck Calculator – Salary After Tax Estimate 2026',
  description: 'Calculate net salary, paycheck deductions, and take-home pay after federal taxes for 2026. Includes FICA and standard deduction estimates.',
  keywords: ['paycheck calculator', 'salary after tax', 'take home pay calculator', 'net pay estimator', 'biweekly paycheck calculator', '2026 tax withholding'],
  alternates: {
    canonical: '/tax/paycheck-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Paycheck Calculator"
        description="Estimate your paycheck after federal taxes, FICA deductions, and benefits."
        url="/tax/paycheck-calculator"
      />
      <PaycheckPage />
      <TaxRelatedCalculators currentPath="/tax/paycheck-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
