import { Metadata } from 'next';
import PaycheckClient from './PaycheckClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Paycheck Calculator – Salary After Tax Estimate',
  description: 'Calculate net salary, paycheck deductions, and take-home pay after federal taxes.',
  keywords: ['paycheck calculator', 'salary after tax', 'take home pay calculator', 'net pay estimator', 'biweekly paycheck calculator'],
};

export default function PaycheckCalculatorPage() {
  const faqs = [
    {
      question: "What is the difference between gross pay and net pay?",
      answer: "Gross pay is the total amount of money you earn before any taxes or deductions are taken out. Net pay, also known as take-home pay, is the amount you actually receive in your bank account after federal taxes, state taxes, FICA (Social Security and Medicare), and other deductions."
    },
    {
      question: "What taxes are deducted from my paycheck?",
      answer: "Typically, your employer will withhold Federal Income Tax, Social Security tax (6.2%), and Medicare tax (1.45%). Depending on where you live, you may also have State and Local income taxes deducted."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Paycheck Calculator"
        description="Estimate your paycheck after federal taxes, FICA deductions, and benefits."
        url="/tax/paycheck-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Paycheck Calculator</h1>
        <p className="text-lg text-slate-600">
          Estimate your paycheck after federal taxes, FICA deductions, and benefits to determine your true take-home pay.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <PaycheckClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter your gross salary (either hourly or annual), your pay frequency, and your filing status. The calculator will estimate your federal tax withholdings, Social Security, and Medicare deductions to give you your net take-home pay per paycheck.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Gross Salary:</strong> Your total earnings before any deductions.</li>
          <li><strong>Pay Frequency:</strong> How often you get paid (e.g., Weekly, Bi-weekly, Semi-monthly, Monthly).</li>
          <li><strong>Filing Status:</strong> Single, Married Filing Jointly, etc., which affects your standard deduction and tax brackets.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Gross Pay Per Check:</strong> Your earnings for that specific pay period before taxes.</li>
          <li><strong>Estimated Taxes:</strong> The combined total of Federal Income Tax, Social Security, and Medicare.</li>
          <li><strong>Take-Home Pay (Net):</strong> The actual amount deposited into your account every payday.</li>
        </ul>

        <h2>Paycheck FAQ</h2>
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
