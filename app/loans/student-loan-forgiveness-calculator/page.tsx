import { Metadata } from 'next';
import StudentLoanForgivenessClient from './StudentLoanForgivenessClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Student Loan Forgiveness Calculator – PSLF & IDR Estimate',
  description: 'Estimate your Public Service Loan Forgiveness (PSLF) and Income-Driven Repayment (IDR) forgiveness timeline and amounts.',
  keywords: ['student loan forgiveness calculator', 'PSLF calculator', 'IDR forgiveness estimator', 'loan discharge calculator'],
};

export default function StudentLoanForgivenessCalculatorPage() {
  const faqs = [
    {
      question: "What is Public Service Loan Forgiveness (PSLF)?",
      answer: "PSLF is a federal program that forgives the remaining balance on your Direct Loans after you have made 120 qualifying monthly payments under a qualifying repayment plan while working full-time for a qualifying employer (government or non-profit)."
    },
    {
      question: "Are forgiven student loans taxable?",
      answer: "Under current federal law (through 2025), forgiven federal student loans are not considered taxable income at the federal level. However, some states may still tax the forgiven amount. PSLF has always been federally tax-free."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Student Loan Forgiveness Calculator"
        description="Estimate your Public Service Loan Forgiveness (PSLF) and Income-Driven Repayment (IDR) forgiveness timeline."
        url="/loans/student-loan-forgiveness-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Student Loan Forgiveness Calculator</h1>
        <p className="text-lg text-slate-600">
          Estimate how much of your federal student loans could be forgiven through PSLF or standard Income-Driven Repayment (IDR).
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <StudentLoanForgivenessClient />

      <article className="prose prose-slate max-w-none mt-12">
        <h2>How It Works</h2>
        <p>
          Enter your current federal student loan balance, your income, and how many qualifying payments you have already made. The calculator estimates your monthly payment under the SAVE plan (a popular IDR plan) and projects when you will receive forgiveness and how much will be forgiven.
        </p>
        
        <h3>Required Inputs</h3>
        <ul>
          <li><strong>Current Loan Balance:</strong> The total amount you owe in federal student loans.</li>
          <li><strong>Interest Rate:</strong> The average interest rate across your federal loans.</li>
          <li><strong>Adjusted Gross Income (AGI):</strong> Your taxable income, which determines your IDR monthly payment.</li>
          <li><strong>Forgiveness Program:</strong> Choose between PSLF (10 years) or standard IDR forgiveness (typically 20-25 years).</li>
          <li><strong>Payments Already Made:</strong> The number of qualifying months you have already been paying.</li>
        </ul>

        <h3>Understanding Your Results</h3>
        <ul>
          <li><strong>Estimated Monthly Payment:</strong> An approximation of your IDR payment based on your income (simplified calculation).</li>
          <li><strong>Amount Forgiven:</strong> The projected remaining balance that will be wiped out at the end of your term.</li>
          <li><strong>Months Until Forgiveness:</strong> How much longer you have to pay before the remaining balance is forgiven.</li>
        </ul>

        <h2>Student Loan Forgiveness FAQ</h2>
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
