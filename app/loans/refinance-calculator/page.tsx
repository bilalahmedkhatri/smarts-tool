import RefinancePage from '@/sections/loans/MortgageRefinancePage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'How is the mortgage refinance break-even point calculated?',
    answer: 'The basic break-even point is your total upfront closing costs divided by your monthly payment reduction. For example, if closing costs are $4,000 and you save $200 per month, your break-even is 20 months. However, true financial break-even must also account for loan term resets: if you refinance a loan with 25 years remaining into a new 30-year loan, you re-amortize over 360 new months, which can increase lifetime interest even as monthly cash flow improves.',
  },
  {
    question: 'How does resetting the loan term affect total refinancing cost?',
    answer: 'Resetting your amortization clock back to 30 years spreads principal repayment over a longer horizon. While this lowers your required monthly payment, it can add tens of thousands in extra cumulative interest. Financial experts recommend comparing total interest over an equivalent remaining term or refinancing into a 15-year or 20-year term to capture true net interest savings.',
  },
  {
    question: 'When is it not worth refinancing a mortgage?',
    answer: 'Refinancing is generally not recommended if you plan to move or sell the property before reaching the break-even point, if your credit score has dropped resulting in unfavorable rate tiers, or if prepayment penalties and title fees outweigh the interest rate reduction.',
  },
];

export const metadata: Metadata = {
  title: 'Mortgage Refinance Calculator | Break-Even, Term Reset & Savings Estimator',
  description: 'Calculate your monthly savings, net interest reduction, and true break-even point when refinancing your mortgage. Model term resets against remaining loan maturity.',
  keywords: ['mortgage refinance calculator', 'refinance break-even', 'mortgage savings calculator', 'loan term reset refinance', 'mortgage interest savings'],
  alternates: {
    canonical: '/loans/refinance-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Mortgage Refinance Calculator"
        description="Calculate your monthly savings, net interest reduction, and break-even point when refinancing your mortgage."
        url="/loans/refinance-calculator"
      />
      <RefinancePage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/refinance-calculator" />
    </>
  );
}
