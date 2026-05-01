import { Metadata } from 'next';
import PersonalLoanClient from './PersonalLoanClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';
import personalLoanContent from '@/lib/data/personal-loan-content.json';

export const metadata: Metadata = {
  title: 'Personal Loan Calculator – Monthly Payment & Interest Estimate',
  description: 'Estimate monthly payments, APR, total interest, and repayment cost using our free personal loan calculator.',
  keywords: ['personal loan calculator', 'loan payment estimator', 'APR calculator', 'unsecured loan calculator', 'installment loan calculator'],
};

export default function PersonalLoanCalculatorPage() {
  const faqs = [
    {
      question: "What is a good APR for a personal loan?",
      answer: "A good APR depends on your credit score. Excellent credit can secure rates around 6-9%, while average credit may see rates from 15-20%."
    },
    {
      question: "Does a longer loan term mean I pay more?",
      answer: "Yes, a longer loan term will lower your monthly payment, but you will pay more in total interest over the life of the loan."
    }
  ];

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <CalculatorSchema 
        name="Personal Loan Calculator"
        description="Estimate monthly payments, APR, total interest, and repayment cost for a personal loan."
        url="/loans/personal-loan-calculator"
      />
      <FaqSchema faqs={faqs} />

      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Personal Loan Calculator</h1>
        <p className="text-lg text-slate-600">
          Calculate personal loan payments instantly based on loan amount, APR, and term.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <PersonalLoanClient />

      <GenericSEO content={personalLoanContent as SEOContent} />

      <RelatedCalculators />
    </div>
  );
}
