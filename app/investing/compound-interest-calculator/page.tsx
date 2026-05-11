import CompoundInterestPage from '@/sections/compound-interest/CompoundInterestPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Compound Interest Calculator — Daily, Monthly, Quarterly & Annual',
  description: 'Calculate how your money grows with daily, monthly, quarterly, or annual compounding. See year-by-year projections with our free compound interest calculator.',
  keywords: ['compound interest calculator', 'daily compounding calculator', 'monthly compounding calculator', 'investment growth calculator', 'future value calculator'],
  alternates: {
    canonical: '/investing/compound-interest-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Compound Interest Calculator"
        description="Calculate how your money grows with daily, monthly, quarterly, or annual compounding."
        url="/investing/compound-interest-calculator"
      />
      <CompoundInterestPage />
    </>
  );
}
