import RefinancePage from '@/sections/loans/MortgageRefinancePage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

export const metadata: Metadata = {
  title: 'Mortgage Refinance Calculator | Break-Even & Savings Estimator',
  description: 'Calculate your monthly savings and break-even point when refinancing your mortgage. Compare your current rate with new offers. Free mortgage refinance tool.',
  keywords: ['mortgage refinance calculator', 'refinance break-even', 'mortgage savings calculator', 'should i refinance', 'mortgage interest savings'],
  alternates: {
    canonical: '/loans/refinance-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Mortgage Refinance Calculator"
        description="Calculate your monthly savings and break-even point when refinancing your mortgage."
        url="/loans/refinance-calculator"
      />
      <RefinancePage />
      <RelatedCalculators currentPath="/loans/refinance-calculator" />
    </>
  );
}
