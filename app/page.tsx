import { Metadata } from 'next';
import HomePage from '@/sections/home/HomePage';

export const metadata: Metadata = {
  title: 'SmartTools | Free Financial Calculators & Planning Tools',
  description: 'Access 20+ professional-grade financial calculators. Calculate mortgages, student loans, taxes, retirement growth, and credit payoff strategies for free.',
  keywords: [
    'free financial calculators', 
    'mortgage calculator', 
    'loan payment estimator', 
    'tax calculator 2025', 
    'retirement planner', 
    'student loan forgiveness calculator',
    'auto loan calculator',
    'debt to income ratio calculator',
    'compound interest calculator'
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SmartTools | Professional Financial Calculators',
    description: 'Accurate, fast, and free financial tools for all your planning needs.',
    url: '/',
    type: 'website',
  },
};

export default function Home() {
  return <HomePage />;
}
