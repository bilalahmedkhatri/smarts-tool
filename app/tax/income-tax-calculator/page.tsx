import TaxPage from '@/sections/salary-tax/TaxPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Salary Tax Calculator 2025 | Free US Take-Home Pay Estimator',
  description: 'Calculate your US take-home pay for 2025. Includes federal tax, state tax, Social Security, and Medicare. Get a detailed monthly and bi-weekly breakdown.',
  keywords: ['salary calculator', 'tax calculator 2025', 'take home pay', 'net income calculator', 'federal tax calculator'],
  alternates: {
    canonical: '/tax/income-tax-calculator',
  },
  openGraph: {
    title: 'Salary Tax Calculator 2025 | Free US Take-Home Pay Estimator',
    description: 'Calculate your US take-home pay for 2025 with our free estimator.',
    url: '/tax/income-tax-calculator',
    type: 'website',
  },
};

export default function Page() {
  return <TaxPage />;
}
