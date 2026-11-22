import { Metadata } from 'next';
import DividendPage from '@/sections/investing/DividendPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is a good dividend yield?',
    answer: 'A dividend yield between 2% and 6% is generally considered healthy. Yields above 10% may indicate a risky or unsustainable payout.',
  },
  {
    question: 'Is reinvesting dividends better than taking cash?',
    answer: 'Reinvesting dividends (DRIP) compounds your growth over time by buying more shares. For long-term investors, DRIP typically outperforms taking cash payouts.',
  },
  {
    question: 'How often are dividends paid?',
    answer: 'Most dividends are paid quarterly, though some companies pay monthly or annually. Our calculator lets you model any frequency.',
  },
];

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
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/investing/dividend-calculator" />
    </>
  );
}
