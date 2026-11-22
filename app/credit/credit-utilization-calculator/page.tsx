import { Metadata } from 'next';
import CreditUtilizationPage from '@/sections/credit/CreditUtilizationPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is a good credit utilization ratio?',
    answer: 'A credit utilization ratio below 30% is considered good, and below 10% is excellent. Our calculator helps you see how your current utilization impacts your credit score.',
  },
  {
    question: 'Does paying more than the minimum reduce utilization?',
    answer: 'Yes. Paying more than the minimum reduces your outstanding balance faster, which directly lowers your credit utilization ratio and can improve your credit score.',
  },
  {
    question: 'Should I close a credit card to lower utilization?',
    answer: 'Closing a card reduces your total available credit, which can actually increase your utilization ratio. It is usually better to keep cards open and simply spend less.',
  },
];

export const metadata: Metadata = {
  title: 'Credit Utilization Calculator – Ratio & Score Impact',
  description: 'Calculate your credit utilization ratio and see how it affects your credit score. Learn how to optimize your credit usage.',
  keywords: ['credit utilization calculator', 'credit utilization ratio', 'credit score impact', 'utilization rate', 'credit usage calculator'],
  alternates: {
    canonical: '/credit/credit-utilization-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Credit Utilization Calculator"
        description="Calculate your credit utilization ratio and see how it affects your credit score."
        url="/credit/credit-utilization-calculator"
      />
      <CreditUtilizationPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/credit/credit-utilization-calculator" />
    </>
  );
}
