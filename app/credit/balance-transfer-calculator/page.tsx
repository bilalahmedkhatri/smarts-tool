import { Metadata } from 'next';
import BalanceTransferPage from '@/sections/credit/BalanceTransferPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'Is a balance transfer worth the fee?',
    answer: 'A balance transfer is worth it if the savings from the lower APR exceed the transfer fee (typically 3–5% of the transferred amount). Use our calculator to compare your current interest costs against the new APR and fee.',
  },
  {
    question: 'How long does a 0% introductory APR last?',
    answer: 'Introductory 0% APR periods typically range from 12 to 21 months depending on the card issuer and your credit score. Our balance transfer calculator helps you plan your payoff strategy within the promotional window.',
  },
  {
    question: 'What happens if I do not pay off the balance before the 0% promotional period ends?',
    answer: 'If an unpaid balance remains when the introductory window expires, the remaining balance begins accruing interest at the card\'s standard variable APR (typically 18% to 29.99%). Unlike deferred-interest store cards, standard bank 0% balance transfer cards do not charge retroactive interest on already paid amounts, but any remaining principal immediately incurs full interest charges.',
  },
  {
    question: 'Will a balance transfer hurt my credit score?',
    answer: 'Initially, a balance transfer may cause a slight dip due to the hard credit inquiry and new account. However, if it helps you pay down debt faster, your credit score can improve over time as your credit utilization decreases.',
  },
];

export const metadata: Metadata = {
  title: 'Balance Transfer Calculator – Credit Card Savings Estimate',
  description: 'Estimate savings from transferring credit card balances to lower APR or 0% introductory cards. Compare transfer fees and promotional periods.',
  keywords: ['balance transfer calculator', 'credit card balance transfer savings', '0 APR transfer calculator', 'debt transfer calculator', 'credit card consolidation'],
  alternates: {
    canonical: '/credit/balance-transfer-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Balance Transfer Calculator"
        description="Estimate savings from transferring credit card balances to lower APR cards."
        url="/credit/balance-transfer-calculator"
      />
      <BalanceTransferPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/credit/balance-transfer-calculator" />
    </>
  );
}
