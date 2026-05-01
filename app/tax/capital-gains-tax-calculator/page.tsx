import { Metadata } from 'next';
import CapitalGainsClient from './CapitalGainsClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Capital Gains Tax Calculator – Investment Tax Estimate',
  description: 'Estimate taxes owed on stock, crypto, and property capital gains with our free calculator.',
  keywords: ['capital gains tax calculator', 'stock tax calculator', 'crypto tax estimator', 'investment tax calculator 2025'],
};

export default function CapitalGainsCalculatorPage() {
  const faqs = [
    {
      question: "What is the difference between short-term and long-term capital gains?",
      answer: "Short-term capital gains apply to assets held for one year or less and are taxed as ordinary income, which can be as high as 37%. Long-term capital gains apply to assets held for more than one year and benefit from lower tax rates of 0%, 15%, or 20% depending on your income."
    },
    {
      question: "How can I lower my capital gains tax?",
      answer: "The easiest way to lower my capital gains tax is to hold your investments for more than one year to qualify for long-term rates. You can also offset your gains with capital losses through a strategy called tax-loss harvesting."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Capital Gains Tax Calculator"
        description="Estimate taxes owed on stock, crypto, and property capital gains."
        url="/tax/capital-gains-tax-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Capital Gains Tax Calculator</h1>
        <p className="text-lg text-slate-600">
          Calculate your estimated short-term and long-term capital gains taxes on stocks, real estate, and crypto.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <CapitalGainsClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter the purchase price and sale price of your asset, how long you held it, and your overall taxable income. The calculator determines whether your profit is subject to short-term or long-term tax rates and estimates your tax bill.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Purchase Price (Cost Basis):</strong> What you originally paid for the asset, plus any fees or commissions.</li>
          <li><strong>Sale Price:</strong> What you sold the asset for, minus any sale fees.</li>
          <li><strong>Holding Period:</strong> Whether you held the asset for 1 Year or Less (Short-term) or More Than 1 Year (Long-term).</li>
          <li><strong>Ordinary Taxable Income:</strong> Your regular income from your job or business, which determines your tax bracket.</li>
          <li><strong>Filing Status:</strong> Single, Married Filing Jointly, etc.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Total Gain (or Loss):</strong> The raw profit made from the sale.</li>
          <li><strong>Estimated Tax Owed:</strong> How much of that profit you owe to the IRS.</li>
          <li><strong>Net Profit:</strong> Your total profit after paying the capital gains tax.</li>
        </ul>

        <h2>Capital Gains FAQ</h2>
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
