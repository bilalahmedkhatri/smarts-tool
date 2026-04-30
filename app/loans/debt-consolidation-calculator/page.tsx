import { Metadata } from 'next';
import DebtConsolidationClient from './DebtConsolidationClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';

export const metadata: Metadata = {
  title: 'Debt Consolidation Calculator – Loan Savings & Monthly Payment',
  description: 'Compare debt consolidation loan payments, interest savings, and repayment timelines.',
};

export default function DebtConsolidationPage() {
  const faqs = [
    {
      question: "What is debt consolidation?",
      answer: "Debt consolidation is the process of taking out a new loan to pay off multiple smaller debts, usually credit cards or personal loans. The goal is to simplify payments and ideally secure a lower overall interest rate."
    },
    {
      question: "Is debt consolidation a good idea?",
      answer: "It can be a good idea if the new consolidation loan has a lower interest rate than your current debts and you are committed to not accumulating new debt. It simplifies your finances into one monthly payment."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Debt Consolidation Calculator</h1>
        <p className="text-lg text-slate-600">
          See whether consolidating multiple debts into one payment can reduce interest and simplify repayment.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <DebtConsolidationClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Compare your current monthly payments across multiple debts with a single, new consolidation loan. Input the total balance of the debts you want to consolidate, your average current interest rate, and your current total monthly payment. Then input the proposed consolidation loan terms to see your potential savings.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Total Debt Balance:</strong> The sum of all the balances you want to consolidate.</li>
          <li><strong>Current Average Interest Rate:</strong> The estimated blended interest rate of your current debts.</li>
          <li><strong>Current Total Monthly Payment:</strong> The sum of the payments you make each month across all these debts.</li>
          <li><strong>New Loan Interest Rate:</strong> The APR offered for your new consolidation loan.</li>
          <li><strong>New Loan Term:</strong> The length of the new loan in months.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>New Monthly Payment:</strong> What you will pay each month with the consolidated loan.</li>
          <li><strong>Monthly Savings:</strong> The difference between your old total payments and your new single payment.</li>
          <li><strong>Interest Savings:</strong> How much less interest you will pay over the life of the loan.</li>
        </ul>

        <h2>Debt Consolidation FAQ</h2>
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
