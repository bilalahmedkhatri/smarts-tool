import CreditScoreLoanPage from '@/sections/credit/CreditScoreLoanPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Loan Calculator by Credit Score – Approval Estimate & Monthly Payment',
  description: 'Estimate loan approval likelihood and monthly payments based on your credit score range. Find the best rates for your FICO score.',
  keywords: ['loan calculator by credit score', 'credit score impact on loans', 'interest rate by credit score', 'loan approval odds', 'FICO score loan estimator'],
  alternates: {
    canonical: '/credit/credit-score-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Loan Calculator by Credit Score"
        description="Estimate loan approval likelihood and monthly payments based on your credit score range."
        url="/credit/credit-score-loan-calculator"
      />
      <CreditScoreLoanPage />
    </>
  );
}
