import { Metadata } from 'next';
import ForgivenessPage from '@/sections/student-loan/ForgivenessPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is the current status of the federal SAVE plan in 2026?',
    answer: 'A federal court order ended SAVE in March 2026. Borrowers must choose another available repayment plan based on their loan eligibility. The official Federal Student Aid Loan Simulator can help compare available options.',
  },
  {
    question: 'How does Public Service Loan Forgiveness (PSLF) work?',
    answer: 'PSLF forgives the remaining balance on your federal Direct Loans tax-free after you make 120 qualifying monthly payments under an accepted repayment plan while working full-time for a qualifying 501(c)(3) nonprofit or government employer.',
  },
  {
    question: 'Is student loan forgiveness taxable in 2026?',
    answer: 'Under the American Rescue Plan Act (ARPA), student loan forgiveness was temporarily exempt from federal income tax through December 31, 2025. In 2026, that temporary exclusion has expired. As a result, non-PSLF income-driven forgiveness may be treated as taxable income on your federal return, whereas PSLF discharges remain permanently 100% tax-free under IRC Section 108(f)(1).',
  },
  {
    question: 'Can I qualify for student loan forgiveness under current rules?',
    answer: 'Eligibility depends on loan type, disbursement dates, repayment plan and, for PSLF, qualifying employment. RAP became available in July 2026. Confirm your eligibility and exact payment amount with Federal Student Aid before using this conditional projection.',
  },
];

export const metadata: Metadata = {
  title: 'Student Loan Forgiveness Calculator (2026) | IBR, PSLF & IDR Estimator',
  description: 'Estimate the remaining student loan balance using confirmed PSLF or IBR payment terms. Learn about the SAVE plan transition and current federal repayment options.',
  keywords: ['student loan forgiveness calculator', 'student loan repayment calculator 2026', 'PSLF estimator', 'IBR calculator', 'student loan taxability 2026'],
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
