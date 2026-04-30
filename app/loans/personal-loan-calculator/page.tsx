import { Metadata } from 'next';
import PersonalLoanClient from './PersonalLoanClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';

export const metadata: Metadata = {
  title: 'Personal Loan Calculator – Monthly Payment & Interest Estimate',
  description: 'Estimate monthly payments, APR, total interest, and repayment cost using our free personal loan calculator.',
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
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Personal Loan Calculator</h1>
        <p className="text-lg text-slate-600">
          Calculate personal loan payments instantly based on loan amount, APR, and term.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <PersonalLoanClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter the total amount you want to borrow, the expected interest rate (APR), and how long you want to take to repay it (the term). The calculator will show your expected monthly payment and total cost.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Loan Amount:</strong> The total amount of money you are borrowing.</li>
          <li><strong>APR (Interest Rate):</strong> The annual percentage rate charged by the lender.</li>
          <li><strong>Loan Term:</strong> The number of months or years you have to repay the loan.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Monthly Payment:</strong> The fixed amount you will pay every month.</li>
          <li><strong>Total Interest Paid:</strong> The overall cost of borrowing the money.</li>
          <li><strong>Total Repayment:</strong> The sum of your principal plus all interest paid.</li>
        </ul>

        <h2>Personal Loan FAQ</h2>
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
