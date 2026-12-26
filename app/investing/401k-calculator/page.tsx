import { Metadata } from 'next';
import Four01kPage from '@/sections/investing/Four01kPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is the 401(k) contribution limit for 2026 and 2027?',
    answer: 'For most 401(k)s, the employee deferral limit is $24,500 in 2026 and $25,500 in 2027. Eligible age 50+ totals are $32,500 and $34,000; eligible ages 60–63 totals are $35,750 and $37,250. Employer contributions are separate; total annual additions limits (excluding eligible catch-up) are $72,000 and $75,000, subject to compensation and plan rules.',
  },
  {
    question: 'Should I choose a Roth or Traditional 401k?',
    answer: 'Traditional and Roth 401(k) contributions have different tax treatment. The calculator illustrates account growth, not the taxes or eligibility of either option.',
  },
  {
    question: 'Can I borrow from my 401k?',
    answer: 'Some plans allow 401k loans up to 50% of your balance or $50,000. However, borrowing reduces your retirement savings and may have tax consequences if not repaid.',
  },
];

export const metadata: Metadata = {
  title: '401k Calculator – Retirement Contribution Growth Estimate',
  description: 'Estimate 401k growth, employer matching, and retirement account balance over time using our free 401k planner.',
  keywords: ['401k calculator', 'retirement contribution calculator', '401k growth estimator', 'employer match calculator', 'retirement planning tool'],
  alternates: {
    canonical: '/investing/401k-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="401k Calculator"
        description="Estimate 401k growth, employer matching, and retirement account balance over time."
        url="/investing/401k-calculator"
      />
      <Four01kPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/investing/401k-calculator" />
    </>
  );
}
