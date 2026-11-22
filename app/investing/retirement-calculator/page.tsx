import { Metadata } from 'next';
import RetirementPage from '@/sections/investing/RetirementPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'How much do I need to retire comfortably?',
    answer: 'A common rule is the 4% rule: save 25 times your annual retirement expenses. For $60,000/year in retirement, aim for $1.5 million.',
  },
  {
    question: 'When should I start saving for retirement?',
    answer: 'The earlier, the better. Starting in your 20s lets compound growth work its magic. Even small contributions grow significantly over 30+ years.',
  },
  {
    question: 'Should I invest for growth or income in retirement?',
    answer: 'A blend of both. Growth investments (stocks) work better early on, while income investments (bonds, dividends) stabilize as you approach retirement.',
  },
];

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
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/investing/retirement-calculator" />
    </>
  );
}
