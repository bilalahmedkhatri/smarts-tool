import { Metadata } from 'next';
import Four01kClient from './Four01kClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: '401k Calculator – Retirement Contribution Growth Estimate',
  description: 'Estimate 401k growth, employer matching, and retirement account balance over time.',
  keywords: ['401k calculator', 'retirement contribution calculator', '401k growth estimator', 'employer match calculator'],
};

export default function Four01kCalculatorPage() {
  const faqs = [
    {
      question: "What is a 401(k) employer match?",
      answer: "An employer match is when your company contributes a certain amount to your retirement savings plan based on the amount you contribute. For example, a common match is 50% of your contributions up to 6% of your salary. This is essentially free money and you should always try to contribute enough to get the full match."
    },
    {
      question: "How much should I contribute to my 401(k)?",
      answer: "Financial experts generally recommend saving 10% to 15% of your pre-tax income for retirement, which includes any employer match. At a minimum, you should contribute enough to get your full employer match."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="401k Calculator"
        description="Estimate 401k growth, employer matching, and retirement account balance over time."
        url="/investing/401k-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">401k Calculator</h1>
        <p className="text-lg text-slate-600">
          Project future retirement savings using annual contributions and employer matching.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <Four01kClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter your current salary, your contribution percentage, your employer's matching rules, and your estimated annual return. The calculator will estimate how your 401(k) balance will grow over time until you retire.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Current Salary:</strong> Your gross annual income.</li>
          <li><strong>Your Contribution (%):</strong> The percentage of your salary you contribute each paycheck.</li>
          <li><strong>Employer Match (%):</strong> The percentage of your contribution your employer matches.</li>
          <li><strong>Employer Limit (%):</strong> The maximum percentage of your salary your employer will match.</li>
          <li><strong>Expected Annual Return:</strong> The estimated percentage your investments will grow each year.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Total Balance at Retirement:</strong> The estimated total size of your 401(k) nest egg.</li>
          <li><strong>Your Total Contributions:</strong> The total money you deducted from your paychecks.</li>
          <li><strong>Employer Contributions:</strong> The "free money" your employer added to your account over your career.</li>
        </ul>

        <h2>401(k) FAQ</h2>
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
