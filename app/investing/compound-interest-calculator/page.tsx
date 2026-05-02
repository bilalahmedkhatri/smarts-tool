import InvestmentPage from '@/sections/investment/InvestmentPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Compound Interest Calculator – Investment Growth Estimator',
  description: 'Estimate future investment growth with compound interest, monthly contributions, and annual returns. See your future value with inflation adjustments.',
  keywords: ['compound interest calculator', 'investment growth calculator', 'savings calculator with compound interest', 'future value calculator', 'wealth builder estimator'],
  alternates: {
    canonical: '/investing/compound-interest-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Compound Interest Calculator"
        description="Estimate future investment growth with compound interest, monthly contributions, and annual returns."
        url="/investing/compound-interest-calculator"
      />
      <InvestmentPage />
    </>
  );
}
