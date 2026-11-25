import StudentLoanPage from '@/sections/student-loan/StudentLoanPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What replaced the EFC on the FAFSA in 2026?',
    answer: 'The Expected Family Contribution (EFC) has been permanently replaced by the Student Aid Index (SAI) under the FAFSA Simplification Act. Unlike EFC, the SAI can be as low as -$1,500 and is used by schools to determine Pell Grant and subsidized federal loan eligibility.',
  },
  {
    question: 'How do extra monthly payments affect my student loan payoff?',
    answer: 'Extra payments applied directly to principal reduce your balance immediately, which lowers the interest accrued in every subsequent month. Even an extra $50 to $100 per month can shave years off a 10-year standard repayment schedule and save thousands in interest.',
  },
  {
    question: 'What is the difference between federal SAVE/IDR plans and Standard Repayment?',
    answer: 'The Standard 10-year plan sets fixed monthly payments to pay off your balance in 120 months with the lowest total interest. Income-Driven Repayment (IDR) plans—such as SAVE, IBR, and PAYE—cap monthly payments at a percentage of discretionary income based on family size and federal poverty guidelines.',
  },
  {
    question: 'Should I refinance federal student loans into a private loan?',
    answer: 'Refinancing federal loans into a private loan permanently forfeits federal protections including Income-Driven Repayment (IDR), Public Service Loan Forgiveness (PSLF), and federal forbearance. Only consider private refinancing if you have stable income, strong credit, and do not rely on federal forgiveness.',
  },
];

export const metadata: Metadata = {
  title: 'Student Loan Calculator (2026) – Payment, Extra Payoff & SAI Guide',
  description: 'Calculate your monthly student loan payments, total interest, and payoff date with extra payments. Includes 2026 federal repayment plans and FAFSA SAI guidance.',
  keywords: [
    'student loan calculator',
    'student loan payoff calculator 2026',
    'monthly student loan payment',
    'extra payment student loan calculator',
    'student aid index sai',
    'federal student loan repayment plans'
  ],
  alternates: {
    canonical: '/loans/student-loan-calculator',
  },
  openGraph: {
    title: 'Student Loan Calculator (2026) – Payment, Extra Payoff & SAI Guide',
    description: 'Estimate monthly student loan payments, interest savings from extra payments, and compare 2026 federal repayment plans.',
    url: '/loans/student-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Student Loan Calculator"
        description="Calculate your monthly student loan payments, extra payment interest savings, and payoff timeline."
        url="/loans/student-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'Student Loan Calculator', url: '/loans/student-loan-calculator' },
        ]}
      />
      <StudentLoanPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/student-loan-calculator" />
    </>
  );
}
