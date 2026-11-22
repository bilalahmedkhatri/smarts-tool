import { Metadata } from 'next';
import PersonalLoanPage from '@/sections/loans/PersonalLoanPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is a good APR for a personal loan?',
    answer: 'A good APR for a personal loan is typically between 6% and 12%. Your exact rate depends on your credit score, income, and loan term.',
  },
  {
    question: 'Can I get a personal loan with bad credit?',
    answer: 'Yes, but options are limited and rates are higher. Some lenders specialize in subprime personal loans, but be cautious of very high APRs.',
  },
  {
    question: 'How does loan term affect my payments?',
    answer: 'Longer terms mean lower monthly payments but more total interest paid. Use our calculator to find the optimal balance between affordability and cost.',
  },
];

export const metadata: Metadata = {
  title: 'Personal Loan Calculator – Monthly Payment & Interest Estimate',
  description: 'Estimate monthly payments, APR, total interest, and repayment cost using our free personal loan calculator.',
  keywords: ['personal loan calculator', 'loan payment estimator', 'APR calculator', 'unsecured loan calculator', 'installment loan calculator'],
  alternates: {
    canonical: '/loans/personal-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Personal Loan Calculator"
        description="Estimate monthly payments, APR, total interest, and repayment cost for a personal loan."
        url="/loans/personal-loan-calculator"
      />
      <PersonalLoanPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/personal-loan-calculator" />
    </>
  );
}
