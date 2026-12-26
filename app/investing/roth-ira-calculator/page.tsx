import { Metadata } from 'next';
import RothIraPage from '@/sections/investing/RothIraPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What are the Roth IRA contribution limits for 2026 and 2027?',
    answer: 'In both 2026 and 2027 the combined traditional and Roth IRA limit is $7,500 ($8,600 if age 50 or older by year-end), subject to taxable compensation and income-based Roth eligibility. For single filers the Roth phase-out is $153,000–$168,000 in 2026 and $158,000–$173,000 in 2027; for joint filers $242,000–$252,000 and $250,000–$260,000 respectively. Married filing separately while living with a spouse generally has a $0–$10,000 range.',
  },
  {
    question: 'Roth IRA or Traditional IRA — which is better?',
    answer: 'Roth contributions are after-tax; qualified distributions can be tax-free. Traditional IRA contributions may be deductible and withdrawals are generally taxable. Eligibility, filing status and future tax rates matter.',
  },
  {
    question: 'Can I withdraw from a Roth IRA without penalty?',
    answer: 'Regular contributions can generally be withdrawn without tax or penalty. Earnings are generally tax-free on qualified distributions satisfying the five-tax-year rule and an eligible event such as reaching age 59½. Conversion and nonqualified withdrawal rules differ.',
  },
];

export const metadata: Metadata = {
  title: 'Roth IRA Calculator – Retirement Growth & Contribution Estimate',
  description: 'Estimate Roth IRA account growth and retirement contributions. Model hypothetical retirement growth and check general 2026 and 2027 contribution limits.',
  keywords: ['Roth IRA calculator', 'roth ira contribution limit', 'roth vs traditional ira', 'retirement account calculator', 'tax-free investment growth'],
  alternates: {
    canonical: '/investing/roth-ira-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Roth IRA Calculator"
        description="Estimate Roth IRA account growth and retirement contributions."
        url="/investing/roth-ira-calculator"
      />
      <RothIraPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/investing/roth-ira-calculator" />
    </>
  );
}
