import PersonalLoanPage from '@/sections/loans/PersonalLoanPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Personal Loan Calculator – Monthly Payment & Interest Estimate',
  description: 'Estimate monthly payments, APR, total interest, and repayment cost using our free personal loan calculator.',
  keywords: ['personal loan calculator', 'loan payment estimator', 'APR calculator', 'unsecured loan calculator', 'installment loan calculator'],
  alternates: {
    canonical: '/loans/personal-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Personal Loan Calculator"
        description="Estimate monthly payments, APR, total interest, and repayment cost for a personal loan."
        url="/loans/personal-loan-calculator"
      />
      <PersonalLoanPage />
    </>
  );
}
