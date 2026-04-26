import { Metadata } from 'next';
import MortgagePage from '@/sections/mortgage/MortgagePage';

export const metadata: Metadata = {
  title: 'Free Mortgage Calculator | Calculate Monthly Payments',
  description: 'Easily calculate your monthly mortgage payment including principal, interest, taxes, and insurance. See your amortization schedule instantly.',
};

export default function Home() {
  return <MortgagePage />;
}
