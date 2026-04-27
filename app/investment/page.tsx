import InvestmentPage from '@/sections/investment/InvestmentPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Investment Growth Calculator | SmartTools',
  description: 'Project your future wealth with our investment growth calculator. Calculate compound interest and see how your savings grow over time.',
  keywords: ['investment calculator', 'compound interest', 'wealth projector', 'savings growth', 'financial future', 'interest calculator'],
};

export default function Page() {
  return <InvestmentPage />;
}
