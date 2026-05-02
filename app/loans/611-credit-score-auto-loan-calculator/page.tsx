import SixOneOneAutoLoanPage from '@/sections/loans/SixOneOneAutoLoanPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: '611 Credit Score Auto Loan Calculator – Subprime Rates & Payments',
  description: 'Estimate your monthly car payment and interest rate if you have a 611 credit score (subprime credit tier) using our specialized auto financing tool.',
  keywords: ['611 credit score auto loan', 'bad credit car loan calculator', 'subprime auto loan calculator', 'poor credit car financing', 'auto loan rate estimator'],
  alternates: {
    canonical: '/loans/611-credit-score-auto-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="611 Credit Score Auto Loan Calculator"
        description="Estimate your monthly car payment and interest rate if you have a 611 credit score."
        url="/loans/611-credit-score-auto-loan-calculator"
      />
      <SixOneOneAutoLoanPage />
    </>
  );
}
