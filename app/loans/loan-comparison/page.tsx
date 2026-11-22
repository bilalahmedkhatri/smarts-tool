import LoanComparisonPage from '@/sections/loan-comparison/LoanComparisonPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

export const metadata: Metadata = {
  title: 'Loan Comparison Calculator | Compare Interest Rates & Terms',
  description: 'Compare multiple loan scenarios side-by-side. Find the best interest rates, monthly payments, and total loan costs to save money.',
  keywords: ['loan comparison', 'compare loans', 'interest rate calculator', 'debt comparison', 'financial planning', 'loan estimator'],
  alternates: {
    canonical: '/loans/loan-comparison',
  },
  openGraph: {
    title: 'Loan Comparison Calculator | Compare Interest Rates & Terms',
    description: 'Compare multiple loan scenarios side-by-side to save money.',
    url: '/loans/loan-comparison',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Loan Comparison Calculator"
        description="Compare multiple loan scenarios side-by-side to find the best interest rates and terms."
        url="/loans/loan-comparison"
      />
      <LoanComparisonPage />
      <RelatedCalculators currentPath="/loans/loan-comparison" />
    </>
  );
}
