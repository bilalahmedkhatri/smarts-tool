import { Metadata } from 'next';
import PaycheckPage from '@/sections/salary-tax/PaycheckPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';

const faqs = [
  {
    question: 'How much should I withhold from my paycheck in 2026?',
    answer: 'Use our paycheck calculator to estimate your exact withholding obligations based on 2026 standard deductions. Withholding too little means a tax bill on Tax Day, while withholding too much gives the IRS an interest-free loan.',
  },
  {
    question: 'What mandatory deductions show up on every US paycheck?',
    answer: 'Standard deductions include Federal Income Tax, State Income Tax (in states with an income tax), Social Security (6.2% up to the statutory wage base), and Medicare (1.45% on all earnings, plus 0.9% for high earners).',
  },
  {
    question: 'Why does take-home pay vary so dramatically by state?',
    answer: 'Nine states (including Texas, Florida, Nevada, and Washington) impose 0% personal state income tax on wages, while states like California and New York have top marginal rates exceeding 10%. On an $80,000 salary, state taxes can create a $3,500 to $5,000 difference in annual net take-home pay.',
  },
  {
    question: 'What is the difference between bi-weekly and semi-monthly pay periods?',
    answer: 'Bi-weekly pay schedules occur every two weeks, resulting in 26 paychecks per year and two months with three paychecks. Semi-monthly schedules occur twice per month (typically on the 15th and last day), resulting in exactly 24 paychecks per year.',
  },
];

export const metadata: Metadata = {
  title: 'Paycheck Calculator (2026) – Salary Take-Home & 50-State Tax Estimate',
  description: 'Calculate net take-home pay, federal withholdings, FICA, and state income tax deductions for all 50 US states. Free 2026 paycheck calculator.',
  keywords: [
    'paycheck calculator',
    'salary after tax 2026',
    'take home pay calculator',
    'net pay estimator',
    'biweekly paycheck calculator',
    'state paycheck calculator',
    '2026 tax withholding'
  ],
  alternates: {
    canonical: '/tax/paycheck-calculator',
  },
  openGraph: {
    title: 'Paycheck Calculator (2026) – Salary Take-Home & 50-State Tax Estimate',
    description: 'Calculate net take-home pay, federal withholdings, FICA, and state income tax deductions for all 50 US states.',
    url: '/tax/paycheck-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Paycheck Calculator"
        description="Estimate your paycheck after federal taxes, FICA deductions, and state tax withholdings."
        url="/tax/paycheck-calculator"
      />
      <FaqSchema faqs={faqs} />
      <PaycheckPage />
      <TaxRelatedCalculators currentPath="/tax/paycheck-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
