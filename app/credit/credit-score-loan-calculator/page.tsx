import { Metadata } from 'next';
import CreditScoreLoanPage from '@/sections/credit/CreditScoreLoanPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'Can I get a loan with a 611 credit score?',
    answer: 'A 611 credit score is considered fair. You may qualify for some loans but with higher interest rates compared to those with better scores.',
  },
  {
    question: 'How does my credit score affect my loan rate?',
    answer: 'Higher credit scores generally qualify for lower interest rates. Even a small improvement in your score can significantly reduce your total interest cost.',
  },
  {
    question: 'What credit score do I need for the best loan rates?',
    answer: 'A score of 720 or above typically qualifies for the best rates. Scores between 690-719 are considered good and still qualify for competitive rates.',
  },
];

export const metadata: Metadata = {
  title: 'Loan Calculator by Credit Score – Approval Estimate & Monthly Payment',
  description: 'Estimate loan approval likelihood and monthly payments based on your credit score range. Find the best rates for your FICO score.',
  keywords: ['loan calculator by credit score', 'credit score impact on loans', 'interest rate by credit score', 'loan approval odds', 'FICO score loan estimator'],
  alternates: {
    canonical: '/credit/credit-score-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Loan Calculator by Credit Score"
        description="Estimate loan approval likelihood and monthly payments based on your credit score range."
        url="/credit/credit-score-loan-calculator"
      />
      <CreditScoreLoanPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/credit/credit-score-loan-calculator" />
    </>
  );
}
