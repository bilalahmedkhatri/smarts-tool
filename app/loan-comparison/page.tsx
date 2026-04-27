import LoanComparisonPage from '@/sections/loan-comparison/LoanComparisonPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loan Comparison Calculator | Compare Interest Rates & Terms',
  description: 'Compare multiple loan scenarios side-by-side. Find the best interest rates, monthly payments, and total loan costs to save money.',
  keywords: ['loan comparison', 'compare loans', 'interest rate calculator', 'debt comparison', 'financial planning', 'loan estimator'],
};

export default function Page() {
  return <LoanComparisonPage />;
}
