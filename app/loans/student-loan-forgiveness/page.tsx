import ForgivenessPage from '@/sections/student-loan/ForgivenessPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Loan Forgiveness Calculator | SAVE, PSLF & IDR Estimator',
  description: 'Estimate your monthly payments and potential loan forgiveness under SAVE, PSLF, and other Income-Driven Repayment (IDR) plans. See how much debt you could have discharged.',
  keywords: ['student loan forgiveness calculator', 'SAVE plan calculator', 'PSLF estimator', 'IDR calculator', 'loan discharge estimator'],
  alternates: {
    canonical: '/loans/student-loan-forgiveness',
  },
};

export default function Page() {
  return <ForgivenessPage />;
}
