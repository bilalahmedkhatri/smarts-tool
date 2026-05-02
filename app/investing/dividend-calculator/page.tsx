import DividendPage from '@/sections/investing/DividendPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Dividend Calculator – Yield, Income & Reinvestment Estimate',
  description: 'Estimate dividend income, annual yield, and reinvestment growth for your stock or ETF portfolio. Calculate the long-term power of DRIP.',
  keywords: ['dividend calculator', 'dividend yield calculator', 'DRIP calculator', 'passive income calculator', 'dividend reinvestment calculator', 'stock yield estimator'],
  alternates: {
    canonical: '/investing/dividend-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Dividend Calculator"
        description="Estimate dividend income, annual yield, and reinvestment growth for your stock or ETF portfolio."
        url="/investing/dividend-calculator"
      />
      <DividendPage />
    </>
  );
}
