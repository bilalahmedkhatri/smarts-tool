import RothIraPage from '@/sections/investing/RothIraPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Roth IRA Calculator – Retirement Growth & Contribution Estimate',
  description: 'Estimate Roth IRA account growth and retirement contributions. Calculate tax-free wealth building with our free Roth IRA planner for 2026.',
  keywords: ['Roth IRA calculator', 'roth ira contribution limit', 'roth vs traditional ira', 'retirement account calculator', 'tax-free investment growth'],
  alternates: {
    canonical: '/investing/roth-ira-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Roth IRA Calculator"
        description="Estimate Roth IRA account growth and retirement contributions."
        url="/investing/roth-ira-calculator"
      />
      <RothIraPage />
    </>
  );
}
