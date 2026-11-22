import { Metadata } from 'next';
import CompoundInterestPage from '@/sections/compound-interest/CompoundInterestPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'Which compounding frequency gives the best returns?',
    answer: 'Daily compounding yields the highest returns because interest is added most frequently. However, the difference between daily and monthly compounding is usually small for most investors.',
  },
  {
    question: 'How long does it take for compound interest to double my money?',
    answer: 'The Rule of 72 gives a quick estimate: divide 72 by your annual interest rate to get the approximate number of years to double. For example, at 8% interest, it takes about 9 years.',
  },
  {
    question: 'Does compound interest work against me?',
    answer: 'Yes, when you owe money compound interest increases the amount you owe. This is why paying down high-interest debt quickly is so important.',
  },
];

export const metadata: Metadata = {
  title: 'Compound Interest Calculator - Daily, Monthly, Quarterly & Annual',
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
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/investing/compound-interest-calculator" />
    </>
  );
}
