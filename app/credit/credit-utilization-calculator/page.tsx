import CreditUtilizationPage from '@/sections/credit/CreditUtilizationPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Credit Utilization Calculator – Credit Score Ratio Estimate',
  description: 'Calculate your credit utilization ratio and estimate how it affects your credit score. Find target balances for better scores.',
  keywords: ['credit utilization calculator', 'credit score ratio', 'utilization rate calculator', 'improve credit score calculator', 'debt to credit ratio'],
  alternates: {
    canonical: '/credit/credit-utilization-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Credit Utilization Calculator"
        description="Calculate your credit utilization ratio and estimate its impact on your credit score."
        url="/credit/credit-utilization-calculator"
      />
      <CreditUtilizationPage />
    </>
  );
}
