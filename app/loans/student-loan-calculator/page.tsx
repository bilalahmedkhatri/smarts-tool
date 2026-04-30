import StudentLoanPage from '@/sections/student-loan/StudentLoanPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Loan Calculator | Monthly Payment & Payoff Estimator',
  description: 'Calculate your monthly student loan payments, total interest, and see how extra payments can help you pay off your debt faster. Free student loan payoff tool.',
  keywords: ['student loan calculator', 'monthly payment', 'student loan payoff', 'extra payments', 'loan interest calculator'],
  alternates: {
    canonical: '/loans/student-loan-calculator',
  },
};

export default function Page() {
  return <StudentLoanPage />;
}
