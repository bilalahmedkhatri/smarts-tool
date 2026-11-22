import { Metadata } from 'next';
import CreditCardPage from '@/sections/credit/CreditCardPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'How long will it take to pay off my credit card?',
    answer: 'It depends on your balance, interest rate, and monthly payment. Using our calculator, you can see the exact payoff timeline and total interest paid.',
  },
  {
    question: 'Should I pay more than the minimum?',
    answer: 'Yes. Paying more than the minimum reduces your principal faster and saves you significant interest over the life of the debt.',
  },
  {
    question: 'What is the avalanche vs snowball method?',
    answer: 'The avalanche method pays off the highest-interest debt first, saving the most money. The snowball method pays off the smallest balance first, building momentum.',
  },
];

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
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/credit/credit-card-payoff-calculator" />
    </>
  );
}
