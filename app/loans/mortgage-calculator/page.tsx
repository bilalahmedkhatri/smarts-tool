import MortgagePage from '@/sections/mortgage/MortgagePage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mortgage Calculator | Estimate Monthly House Payments',
  description: 'Calculate your monthly mortgage payment including principal, interest, property taxes, and insurance. Free home loan tool with amortization schedule.',
  keywords: ['mortgage calculator', 'house payment calculator', 'monthly mortgage calculator', 'home loan estimator', 'amortization schedule'],
  alternates: {
    canonical: '/loans/mortgage-calculator',
  },
  openGraph: {
    title: 'Mortgage Calculator | Estimate Monthly House Payments',
    description: 'Calculate your monthly mortgage payment including principal, interest, taxes, and insurance.',
    url: '/loans/mortgage-calculator',
    type: 'website',
  },
};

export default function Page() {
  return <MortgagePage />;
}
