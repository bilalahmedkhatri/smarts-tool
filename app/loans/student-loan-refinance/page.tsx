import RefinancePage from '@/sections/student-loan/RefinancePage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Student Loan Refinance Calculator | Compare Rates & Savings',
  description: 'See how much you can save by refinancing your student loans. Compare your current interest rate and term against new offers to find your total interest savings.',
  keywords: ['student loan refinance calculator', 'refinance savings', 'loan consolidation', 'compare student loan rates', 'interest savings calculator'],
  alternates: {
    canonical: '/loans/student-loan-refinance',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Student Loan Refinance Calculator"
        description="See how much you can save by refinancing your student loans."
        url="/loans/student-loan-refinance"
      />
      <RefinancePage />
    </>
  );
}
