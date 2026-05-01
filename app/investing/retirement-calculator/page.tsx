import RetirementPage from '@/sections/investing/RetirementPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Retirement Calculator | Plan Your Nest Egg & Income',
  description: 'Estimate your total retirement savings and monthly retirement income. Adjust for inflation and explore different contribution levels. Free retirement planning tool.',
  keywords: ['retirement calculator', 'retirement planner', 'retirement income estimator', '4% rule calculator', 'nest egg calculator'],
  alternates: {
    canonical: '/investing/retirement-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Retirement Calculator"
        description="Estimate your total retirement savings and monthly retirement income."
        url="/investing/retirement-calculator"
      />
      <RetirementPage />
    </>
  );
}
