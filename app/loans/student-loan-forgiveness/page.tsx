import { Metadata } from 'next';
import ForgivenessPage from '@/sections/student-loan/ForgivenessPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is the SAVE plan for student loans?',
    answer: 'SAVE (Saving on a Valuable Education) is the current income-driven repayment plan that caps payments at 5% of discretionary income for undergraduate loans and 10% for graduate loans.',
  },
  {
    question: 'How does Public Service Loan Forgiveness (PSLF) work?',
    answer: 'PSLF forgives the remaining balance on your federal student loans after you make 120 qualifying monthly payments while working full-time for a qualifying employer.',
  },
  {
    question: 'Can I qualify for student loan forgiveness?',
    answer: 'Eligibility depends on your loan type, repayment plan, and employment. Use our calculator to estimate your potential forgiveness under SAVE, PSLF, or IDR plans.',
  },
];

export const metadata: Metadata = {
  title: 'Student Loan Forgiveness Calculator | SAVE, PSLF & IDR Estimator',
  description: 'Estimate your monthly payments and potential loan forgiveness under SAVE, PSLF, and other Income-Driven Repayment (IDR) plans. See how much debt you could have discharged.',
  keywords: ['student loan forgiveness calculator', 'SAVE plan calculator', 'PSLF estimator', 'IDR calculator', 'loan discharge estimator'],
  alternates: {
    canonical: '/loans/student-loan-forgiveness',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Student Loan Forgiveness Calculator"
        description="Estimate your monthly payments and potential student loan forgiveness."
        url="/loans/student-loan-forgiveness"
      />
      <ForgivenessPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/student-loan-forgiveness" />
    </>
  );
}
