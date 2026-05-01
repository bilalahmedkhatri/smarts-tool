import { Metadata } from 'next';
import DividendClient from './DividendClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Dividend Calculator – Yield, Income & Reinvestment Estimate',
  description: 'Estimate dividend income, annual yield, and reinvestment growth for your stock or ETF portfolio.',
  keywords: ['dividend calculator', 'dividend yield calculator', 'DRIP calculator', 'passive income calculator', 'dividend reinvestment calculator'],
};

export default function DividendCalculatorPage() {
  const faqs = [
    {
      question: "What is a dividend yield?",
      answer: "A dividend yield is a financial ratio that shows how much a company pays out in dividends each year relative to its stock price. For example, if a stock trades at $100 and pays a $5 annual dividend, the dividend yield is 5%."
    },
    {
      question: "What does DRIP mean?",
      answer: "DRIP stands for Dividend Reinvestment Plan. When you enable DRIP, the cash dividends you receive from a stock or ETF are automatically used to buy more shares of that same asset, compounding your returns over time."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Dividend Calculator"
        description="Estimate dividend income, annual yield, and reinvestment growth for your portfolio."
        url="/investing/dividend-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Dividend Calculator</h1>
        <p className="text-lg text-slate-600">
          Calculate estimated dividend earnings from stocks and ETFs, and see how reinvesting them grows your wealth.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <DividendClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Input your starting investment, expected dividend yield, and how much you plan to add annually. You can choose whether to reinvest the dividends (DRIP) or take them as cash to see how it affects your portfolio's long-term growth.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Starting Principal:</strong> Your initial investment amount.</li>
          <li><strong>Annual Dividend Yield:</strong> The percentage of the stock price paid out in dividends annually.</li>
          <li><strong>Expected Annual Stock Price Growth:</strong> The estimated capital appreciation of the stock.</li>
          <li><strong>Annual Contribution:</strong> How much new cash you plan to invest each year.</li>
          <li><strong>Years to Grow:</strong> The time horizon for your investment.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Total Portfolio Value:</strong> The estimated value of your holdings at the end of the term.</li>
          <li><strong>Annual Dividend Income:</strong> The amount of cash your portfolio will generate per year at the end of the term.</li>
          <li><strong>Total Dividends Earned:</strong> The sum of all dividend payments received over the time horizon.</li>
        </ul>

        <h2>Dividend FAQ</h2>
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
