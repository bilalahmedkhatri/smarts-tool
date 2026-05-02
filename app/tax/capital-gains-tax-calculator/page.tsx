import CapitalGainsPage from '@/sections/salary-tax/CapitalGainsPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Capital Gains Tax Calculator – Investment Tax Estimate 2026',
  description: 'Estimate taxes owed on stock, crypto, and property capital gains for 2026. Compare short-term vs long-term tax rates and optimize your exit strategy.',
  keywords: ['capital gains tax calculator', 'stock tax calculator', 'crypto tax estimator', 'investment tax calculator 2026', 'long term capital gains rates'],
  alternates: {
    canonical: '/tax/capital-gains-tax-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Capital Gains Tax Calculator"
        description="Estimate taxes owed on stock, crypto, and property capital gains."
        url="/tax/capital-gains-tax-calculator"
      />
      <CapitalGainsPage />
    </>
  );
}
