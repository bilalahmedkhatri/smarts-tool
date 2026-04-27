import { Metadata } from 'next';
import MortgagePage from '@/sections/mortgage/MortgagePage';

export const metadata: Metadata = {
  title: 'Free Mortgage Calculator | Calculate Monthly Payments',
  description: 'Easily calculate your monthly mortgage payment including principal, interest, taxes, and insurance. See your amortization schedule instantly.',
  keywords: ['mortgage calculator', 'home loan estimator', 'amortization schedule', 'monthly house payment', 'property tax calculator', 'mortgage interest'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Free Mortgage Calculator | Calculate Monthly Payments',
    description: 'Calculate your monthly mortgage payment including principal, interest, taxes, and insurance.',
    url: '/',
    type: 'website',
  },
};

export default function Home() {
  return <MortgagePage />;
}
