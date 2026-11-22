import { Metadata } from 'next';
import RothIraPage from '@/sections/investing/RothIraPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What are the Roth IRA contribution limits for 2026?',
    answer: 'The 2026 Roth IRA contribution limit is $7,000 ($8,000 if you are 50+). Income limits apply for direct contributions.',
  },
  {
    question: 'Roth IRA or Traditional IRA — which is better?',
    answer: 'Roth IRA contributions are made with after-tax dollars and grow tax-free. Traditional IRA contributions may be tax-deductible. Choose Roth if you expect higher taxes in retirement.',
  },
  {
    question: 'Can I withdraw from a Roth IRA without penalty?',
    answer: 'Yes, you can withdraw your contributions (not earnings) from a Roth IRA at any time without penalty. Earnings can be withdrawn tax-free after age 59½ if the account is 5+ years old.',
  },
];

export const metadata: Metadata = {
  title: 'Roth IRA Calculator – Retirement Growth & Contribution Estimate',
  description: 'Estimate Roth IRA account growth and retirement contributions. Calculate tax-free wealth building with our free Roth IRA planner for 2026.',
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
