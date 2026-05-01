import CreditCardPage from '@/sections/credit/CreditCardPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Credit Card Payoff Calculator | Debt Reduction Strategy',
  description: 'Calculate how long it will take to pay off your credit card debt. See how increasing your monthly payment saves you money in interest. Free credit card interest tool.',
  keywords: ['credit card payoff calculator', 'debt reduction calculator', 'credit card interest calculator', 'pay off credit card fast', 'debt payoff strategy'],
  alternates: {
    canonical: '/credit/credit-card-payoff-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Credit Card Payoff Calculator"
        description="Calculate how long it will take to pay off your credit card debt."
        url="/credit/credit-card-payoff-calculator"
      />
      <CreditCardPage />
    </>
  );
}
