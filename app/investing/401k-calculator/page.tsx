import { Metadata } from 'next';
import Four01kPage from '@/sections/investing/Four01kPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is the 401k contribution limit for 2026?',
    answer: 'The 2026 401k contribution limit is $23,500 ($31,000 if you are 50+). Check the IRS website for the latest annual limits.',
  },
  {
    question: 'Should I choose a Roth or Traditional 401k?',
    answer: 'Choose Roth if you expect to be in a higher tax bracket in retirement. Choose Traditional if you want upfront tax deductions. Our calculator can model both scenarios.',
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
