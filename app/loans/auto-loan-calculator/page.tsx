import AutoLoanPage from '@/sections/loans/AutoLoanPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Auto Loan Calculator | Estimate Monthly Car Payments',
  description: 'Calculate your monthly car loan payment, total interest, and vehicle cost. Includes trade-ins, down payments, and sales tax. Free auto financing tool.',
  keywords: ['auto loan calculator', 'car loan calculator', 'monthly car payment', 'vehicle financing', 'trade-in value calculator', 'auto loan interest'],
  alternates: {
    canonical: '/loans/auto-loan-calculator',
  },
};

export default function Page() {
  return <AutoLoanPage />;
}
