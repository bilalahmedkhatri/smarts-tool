import { Metadata } from 'next';
import BalanceTransferClient from './BalanceTransferClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Balance Transfer Calculator – Credit Card Savings Estimate',
  description: 'Estimate savings from transferring credit card balances to lower APR or 0% introductory cards.',
  keywords: ['balance transfer calculator', 'credit card balance transfer savings', '0 APR transfer calculator', 'debt transfer calculator'],
};

export default function BalanceTransferCalculatorPage() {
  const faqs = [
    {
      question: "What is a balance transfer fee?",
      answer: "A balance transfer fee is a charge imposed by the new credit card issuer for moving your debt to their card. It is typically between 3% and 5% of the total amount transferred."
    },
    {
      question: "Is a 0% introductory APR balance transfer worth it?",
      answer: "Yes, it can save you hundreds or thousands of dollars in interest, provided you can pay off the balance before the promotional period ends and the savings outweigh the balance transfer fee."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Balance Transfer Calculator"
        description="Estimate savings from transferring credit card balances to lower APR cards."
        url="/credit/balance-transfer-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Balance Transfer Calculator</h1>
        <p className="text-lg text-slate-600">
          See whether a balance transfer can reduce your interest payments and accelerate your debt payoff.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <BalanceTransferClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter the details of your current credit card debt and the terms of the new balance transfer offer (including any transfer fees). The calculator will compare the costs to see if you will save money by transferring.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Current Balance:</strong> The total amount of debt you wish to transfer.</li>
          <li><strong>Current APR:</strong> The interest rate on your existing credit card.</li>
          <li><strong>Monthly Payment:</strong> How much you plan to pay toward the debt each month.</li>
          <li><strong>Transfer Fee:</strong> The percentage fee charged to move the balance (usually 3-5%).</li>
          <li><strong>Promotional APR & Months:</strong> The introductory rate (often 0%) and how long it lasts.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Total Savings:</strong> The amount of money you save by transferring, after accounting for the transfer fee.</li>
          <li><strong>Payoff Timeline:</strong> The time it takes to become debt-free in both scenarios.</li>
          <li><strong>Interest Paid:</strong> The total interest charges on both the old and new cards.</li>
        </ul>

        <h2>Balance Transfer FAQ</h2>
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
