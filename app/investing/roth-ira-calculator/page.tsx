import { Metadata } from 'next';
import RothIraClient from './RothIraClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Roth IRA Calculator – Retirement Growth & Contribution Estimate',
  description: 'Estimate Roth IRA account growth and retirement contributions with our free calculator.',
  keywords: ['Roth IRA calculator', 'roth ira contribution limit', 'roth vs traditional ira', 'retirement account calculator'],
};

export default function RothIraCalculatorPage() {
  const faqs = [
    {
      question: "What is the difference between a Roth IRA and a traditional IRA?",
      answer: "A Roth IRA is funded with after-tax dollars, meaning you do not get a tax deduction now, but your money grows tax-free and withdrawals in retirement are tax-free. A traditional IRA is funded with pre-tax dollars, giving you a tax break now, but you pay taxes on withdrawals in retirement."
    },
    {
      question: "Can I withdraw money from my Roth IRA without a penalty?",
      answer: "You can withdraw your contributions (but not the earnings) from a Roth IRA at any time without penalty. To withdraw the earnings tax-free and penalty-free, you must be at least 59½ years old and have held the account for at least 5 years."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Roth IRA Calculator"
        description="Estimate Roth IRA account growth and retirement contributions."
        url="/investing/roth-ira-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Roth IRA Calculator</h1>
        <p className="text-lg text-slate-600">
          Project tax-free retirement savings using our Roth IRA calculator to see how your money can grow over time.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <RothIraClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Input your starting balance, how much you plan to contribute each year (up to the IRS limit), your expected rate of return, and your current age vs retirement age. The calculator will project the tax-free value of your account at retirement.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Current Age & Retirement Age:</strong> Determines your investment time horizon.</li>
          <li><strong>Current Balance:</strong> What you currently have in your Roth IRA.</li>
          <li><strong>Annual Contribution:</strong> The amount you plan to invest each year (the 2024 limit is $7,000 for those under 50).</li>
          <li><strong>Expected Annual Return:</strong> Your estimated investment growth rate.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Total Balance at Retirement:</strong> The estimated value of your tax-free portfolio.</li>
          <li><strong>Your Total Contributions:</strong> The actual cash you deposited.</li>
          <li><strong>Total Investment Growth:</strong> The amount your money grew through compound interest, all of which will be tax-free.</li>
        </ul>

        <h2>Roth IRA FAQ</h2>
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
