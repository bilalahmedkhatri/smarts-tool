import { Metadata } from 'next';
import RefinancePage from '@/sections/student-loan/RefinancePage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'Should I refinance my student loans?',
    answer: 'Refinancing is worth it if you can secure a lower interest rate. Use our calculator to compare your current rate against potential savings from refinancing.',
  },
  {
    question: 'Will refinancing affect my federal loan benefits?',
    answer: 'Yes. Refinancing federal loans with a private lender means losing access to forgiveness programs, income-driven repayment, and deferment options.',
  },
  {
    question: 'What credit score do I need to refinance student loans?',
    answer: 'Most lenders require a credit score of at least 670 for refinancing. Higher scores qualify for the best rates.',
  },
];

export const metadata: Metadata = {
  title: 'Student Loan Refinance Calculator | Compare Rates & Savings',
  description: 'See how much you can save by refinancing your student loans. Compare your current interest rate and term against new offers to find your total interest savings.',
  keywords: ['student loan refinance calculator', 'refinance savings', 'loan consolidation', 'compare student loan rates', 'interest savings calculator'],
  alternates: {
    canonical: '/loans/student-loan-refinance',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Student Loan Refinance Calculator"
        description="See how much you can save by refinancing your student loans."
        url="/loans/student-loan-refinance"
      />
      <RefinancePage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/student-loan-refinance" />
    </>
  );
}
