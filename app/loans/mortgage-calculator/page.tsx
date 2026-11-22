import { Metadata } from 'next';
import MortgagePage from '@/sections/mortgage/MortgagePage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'How much house can I afford?',
    answer: 'A common guideline is the 28/36 rule: your housing costs should not exceed 28% of gross income, and total debt should not exceed 36%. Use our calculator for a personalized estimate.',
  },
  {
    question: 'Is it better to get a 15-year or 30-year mortgage?',
    answer: 'A 15-year mortgage has higher monthly payments but less total interest. A 30-year mortgage has lower payments and more flexibility. Compare both with our calculator.',
  },
  {
    question: 'What is a good mortgage interest rate?',
    answer: 'Rates vary by credit score and market conditions. As of mid-2026, rates for excellent credit are typically in the low 6% range. Check current rates before locking in.',
  },
];

export const metadata: Metadata = {
  title: 'Mortgage Calculator | Estimate Monthly House Payments',
  description: 'Calculate your monthly mortgage payment including principal, interest, property taxes, and insurance. Free home loan tool with amortization schedule.',
  keywords: ['mortgage calculator', 'house payment calculator', 'monthly mortgage calculator', 'home loan estimator', 'amortization schedule'],
  alternates: {
    canonical: '/loans/mortgage-calculator',
  },
  openGraph: {
    title: 'Mortgage Calculator | Estimate Monthly House Payments',
    description: 'Calculate your monthly mortgage payment including principal, interest, taxes, and insurance.',
    url: '/loans/mortgage-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Mortgage Calculator"
        description="Calculate monthly mortgage payments including principal, interest, taxes, and insurance."
        url="/loans/mortgage-calculator"
      />
      <MortgagePage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/mortgage-calculator" />
    </>
  );
}
