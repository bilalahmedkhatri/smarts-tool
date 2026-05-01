import { Metadata } from 'next';
import CreditScoreLoanClient from './CreditScoreLoanClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Loan Calculator by Credit Score – Approval Estimate & Monthly Payment',
  description: 'Estimate loan approval likelihood and monthly payments based on your credit score range.',
  keywords: ['loan calculator by credit score', 'credit score impact on loans', 'interest rate by credit score', 'loan approval odds'],
};

export default function CreditScoreLoanCalculatorPage() {
  const faqs = [
    {
      question: "Can I get a loan with a 600 credit score?",
      answer: "Yes, it is possible to get a loan with a 600 credit score, but you will likely face higher interest rates. Lenders view scores below 670 as subprime, meaning you pose a higher risk."
    },
    {
      question: "How much does my credit score affect my loan interest rate?",
      answer: "Your credit score heavily dictates your interest rate. Someone with excellent credit (750+) might get a 6% APR on a personal loan, while someone with poor credit (below 600) could see rates upwards of 25-30%."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Loan Calculator by Credit Score"
        description="Estimate loan approval likelihood and monthly payments based on your credit score."
        url="/credit/credit-score-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Loan Calculator by Credit Score</h1>
        <p className="text-lg text-slate-600">
          Estimate what loan terms may be available based on your credit score, and calculate your likely monthly payments.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <CreditScoreLoanClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Select your estimated credit score range and enter the loan amount and term you are looking for. The calculator uses average industry interest rates based on credit score bands to estimate your APR and monthly payment.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Estimated Credit Score:</strong> Select the range that best matches your current FICO score.</li>
          <li><strong>Loan Amount:</strong> How much money you are trying to borrow.</li>
          <li><strong>Loan Term:</strong> The repayment length in months.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Estimated APR:</strong> The average interest rate borrowers in your credit score range receive.</li>
          <li><strong>Monthly Payment:</strong> Your estimated monthly installment based on that APR.</li>
          <li><strong>Approval Odds:</strong> A general estimate of how easy or difficult it will be to secure a traditional loan without a co-signer.</li>
        </ul>

        <h2>Credit Score & Loans FAQ</h2>
        {faqs.map((faq, index) => (
          <div key={index} className="mb-6">
            <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </article>

      <RelatedCalculators />
    </div>
  );
}
