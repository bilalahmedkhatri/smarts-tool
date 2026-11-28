import { Metadata } from 'next';
import SixOneOneAutoLoanPage from '@/sections/loans/SixOneOneAutoLoanPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';
import AutoLoanGuideCallout from '@/components/loans/AutoLoanGuideCallout';

const faqs = [
  {
    question: 'Can I get an auto loan with a 611 credit score?',
    answer: 'Yes, but you will likely be in the subprime tier with higher interest rates. A 611 score typically qualifies for auto loans with rates of 10–20% APR depending on the lender and down payment.',
  },
  {
    question: 'How can I lower my auto loan interest rate with bad credit?',
    answer: 'Making a larger down payment, having a co-signer with better credit, and choosing a shorter loan term can all help reduce your interest rate.',
  },
  {
    question: 'Is it better to finance through the dealer or a bank?',
    answer: 'Dealer financing may offer promotional rates but often comes with hidden fees. Getting pre-approved from a bank or credit union gives you negotiating power and transparent terms. Our calculator helps compare both options.',
  },
];

export const metadata: Metadata = {
  title: '611 Credit Score Auto Loan Calculator – Subprime Rates & Payments',
  description: 'Estimate your monthly car payment and interest rate if you have a 611 credit score (subprime credit tier) using our specialized auto financing tool.',
  keywords: ['611 credit score auto loan', 'bad credit car loan calculator', 'subprime auto loan calculator', 'poor credit car financing', 'auto loan rate estimator'],
  alternates: {
    canonical: '/loans/611-credit-score-auto-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="611 Credit Score Auto Loan Calculator"
        description="Estimate your monthly car payment and interest rate if you have a 611 credit score."
        url="/loans/611-credit-score-auto-loan-calculator"
      />
      <SixOneOneAutoLoanPage />
      <AutoLoanGuideCallout currentCategory="auto" />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/611-credit-score-auto-loan-calculator" />
    </>
  );
}
