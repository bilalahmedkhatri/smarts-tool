import { Metadata } from 'next';
import CapitalGainsPage from '@/sections/salary-tax/CapitalGainsPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';

const faqs = [
  {
    question: 'What are long-term capital gains tax rates?',
    answer: 'Long-term capital gains rates are 0%, 15%, or 20% depending on your taxable income. Most middle-income taxpayers pay 15%.',
  },
  {
    question: 'How is short-term capital gains tax different?',
    answer: 'Short-term gains (assets held less than a year) are taxed as ordinary income at your regular tax rate, which can be up to 37%.',
  },
  {
    question: 'Can I offset capital gains with capital losses?',
    answer: 'Yes. Capital losses can offset capital gains dollar-for-dollar. You can also deduct up to $3,000 per year of net losses against ordinary income.',
  },
];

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
      <TaxRelatedCalculators currentPath="/tax/capital-gains-tax-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
