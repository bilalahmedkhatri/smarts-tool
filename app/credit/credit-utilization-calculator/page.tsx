import { Metadata } from 'next';
import CreditUtilizationClient from './CreditUtilizationClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Credit Utilization Calculator – Credit Score Ratio Estimate',
  description: 'Calculate your credit utilization ratio and estimate how it affects your credit score.',
  keywords: ['credit utilization calculator', 'credit score ratio', 'utilization rate calculator', 'improve credit score calculator'],
};

export default function CreditUtilizationCalculatorPage() {
  const faqs = [
    {
      question: "What is a good credit utilization ratio?",
      answer: "A good rule of thumb is to keep your credit utilization ratio below 30%. However, for the best possible credit score, keeping it below 10% is highly recommended by financial experts."
    },
    {
      question: "Does paying off my credit card early help my utilization?",
      answer: "Yes, paying down your balance before your credit card issuer reports to the credit bureaus (usually at the end of the billing cycle) can lower your reported utilization and boost your credit score."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Credit Utilization Calculator"
        description="Calculate your credit utilization ratio and see its impact on your credit score."
        url="/credit/credit-utilization-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Credit Utilization Calculator</h1>
        <p className="text-lg text-slate-600">
          Track your credit utilization percentage to manage and improve your credit score.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <CreditUtilizationClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Your credit utilization ratio is one of the most important factors in your credit score, making up roughly 30% of your FICO score. This calculator helps you see your overall ratio based on the balances and limits of all your credit cards.
        </p>
        
        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-6">
          <p className="font-mono text-sm mb-0">Utilization = Total Balance / Total Credit Limit × 100</p>
        </div>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Total Credit Card Balances:</strong> The combined amount you owe across all your revolving credit accounts.</li>
          <li><strong>Total Credit Limits:</strong> The combined maximum amount you are allowed to borrow across all your cards.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Utilization Ratio:</strong> The percentage of available credit you are currently using.</li>
          <li><strong>Credit Impact:</strong> An estimate of whether your current ratio is helping or hurting your credit score.</li>
          <li><strong>Target Balance:</strong> The maximum balance you should carry to hit the recommended 30% or optimal 10% thresholds.</li>
        </ul>

        <h2>Credit Utilization FAQ</h2>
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
