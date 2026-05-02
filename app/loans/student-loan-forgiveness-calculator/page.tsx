import ForgivenessPage from '@/sections/student-loan/ForgivenessPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Student Loan Forgiveness Calculator – PSLF & IDR Estimate',
  description: 'Estimate your Public Service Loan Forgiveness (PSLF) and Income-Driven Repayment (IDR) forgiveness timeline and amounts using our 2026 student debt tool.',
  keywords: ['student loan forgiveness calculator', 'PSLF calculator', 'IDR forgiveness estimator', 'loan discharge calculator', 'SAVE plan estimator'],
  alternates: {
    canonical: '/loans/student-loan-forgiveness-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Student Loan Forgiveness Calculator"
        description="Estimate your Public Service Loan Forgiveness (PSLF) and Income-Driven Repayment (IDR) forgiveness timeline."
        url="/loans/student-loan-forgiveness-calculator"
      />
      <ForgivenessPage />
    </>
  );
}
