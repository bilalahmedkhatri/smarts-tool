import { Metadata } from 'next';
import DebtToIncomeClient from './DebtToIncomeClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Debt-to-Income Ratio Calculator – DTI Mortgage Approval Estimate',
  description: 'Calculate your Debt-to-Income (DTI) ratio to see if you qualify for a mortgage or personal loan.',
  keywords: ['DTI calculator', 'debt to income ratio', 'mortgage qualification calculator', 'loan approval estimator'],
};

export default function DebtToIncomeCalculatorPage() {
  const faqs = [
    {
      question: "What is a good debt-to-income ratio?",
      answer: "A good DTI ratio is generally considered to be 36% or lower. Most mortgage lenders prefer a DTI of 43% or less to approve a conventional loan, although some programs like FHA loans may allow a higher DTI."
    },
    {
      question: "Does my DTI affect my credit score?",
      answer: "No, your debt-to-income ratio is not reported to the credit bureaus and does not directly affect your credit score. However, lenders use both your credit score and your DTI to decide whether to approve you for a loan."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Debt-to-Income Ratio Calculator"
        description="Calculate your Debt-to-Income (DTI) ratio to see if you qualify for a mortgage or personal loan."
        url="/loans/debt-to-income-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Debt-to-Income (DTI) Calculator</h1>
        <p className="text-lg text-slate-600">
          Find out your DTI ratio to understand how lenders view your financial health and loan eligibility.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <DebtToIncomeClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Your Debt-to-Income (DTI) ratio compares your total monthly debt payments to your gross monthly income. Lenders use this ratio to measure your ability to manage monthly payments and repay the money you plan to borrow.
        </p>
        
        <div className="bg-slate-100 p-4 rounded-lg border border-slate-200 my-6">
          <p className="font-mono text-sm mb-0">DTI = (Total Monthly Debt Payments / Gross Monthly Income) × 100</p>
        </div>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Gross Monthly Income:</strong> Your total income before taxes and deductions.</li>
          <li><strong>Current Monthly Debt:</strong> Include rent/mortgage, auto loans, minimum credit card payments, student loans, and other regular debt obligations. Do NOT include groceries, utilities, or phone bills.</li>
          <li><strong>Proposed New Debt (Optional):</strong> The estimated monthly payment for the new loan or mortgage you are applying for.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Current DTI:</strong> Your ratio right now. Ideally, this should be below 36%.</li>
          <li><strong>Future DTI:</strong> Your ratio if you take on the proposed new debt. Lenders want this below 43% for a mortgage.</li>
          <li><strong>Borrowing Power:</strong> How much more monthly debt you can take on before hitting the 43% maximum threshold.</li>
        </ul>

        <h2>DTI FAQ</h2>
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
