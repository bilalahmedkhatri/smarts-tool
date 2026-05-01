import { Metadata } from 'next';
import SixOneOneAutoLoanClient from './SixOneOneAutoLoanClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: '611 Credit Score Auto Loan Calculator – Subprime Rates & Payments',
  description: 'Estimate your monthly car payment and interest rate if you have a 611 credit score (subprime credit tier).',
  keywords: ['611 credit score auto loan', 'bad credit car loan calculator', 'subprime auto loan calculator', 'poor credit car financing'],
};

export default function SixOneOneAutoLoanCalculatorPage() {
  const faqs = [
    {
      question: "Is 611 a good credit score to buy a car?",
      answer: "A 611 credit score is considered 'subprime.' While you can still get an auto loan with a 611 score, you will likely face significantly higher interest rates than someone with a prime score (661+)."
    },
    {
      question: "What is the average auto loan interest rate for a 611 credit score?",
      answer: "For borrowers in the subprime tier (601-660), average interest rates generally range between 11% and 14% for new cars, and 16% to 20% for used cars, depending on market conditions and the lender."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="611 Credit Score Auto Loan Calculator"
        description="Estimate your monthly car payment and interest rate if you have a 611 credit score."
        url="/loans/611-credit-score-auto-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">611 Credit Score Auto Loan Calculator</h1>
        <p className="text-lg text-slate-600">
          Tailored specifically for subprime borrowers, this calculator estimates your auto loan costs if your credit score is around 611.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <SixOneOneAutoLoanClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Unlike standard calculators that assume excellent credit, this tool defaults to the industry average interest rates for the subprime credit tier (where a 611 score falls). This gives you a more realistic expectation of your monthly payments.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Vehicle Type:</strong> New or Used. Used cars typically carry higher interest rates for subprime borrowers.</li>
          <li><strong>Vehicle Price:</strong> The sticker price of the car.</li>
          <li><strong>Down Payment:</strong> How much cash you are putting down upfront. A larger down payment helps secure better loan terms.</li>
          <li><strong>Trade-In Value:</strong> The value of your current car if you are trading it in.</li>
          <li><strong>Loan Term:</strong> The number of months you will be paying off the loan (e.g., 60 or 72 months).</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Estimated APR:</strong> The average interest rate for a 611 credit score.</li>
          <li><strong>Monthly Payment:</strong> Your required monthly installment.</li>
          <li><strong>Total Interest Paid:</strong> The total cost of borrowing the money, which is often high for subprime loans.</li>
        </ul>

        <h2>Subprime Auto Loan FAQ</h2>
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
