import { Metadata } from 'next';
import AutoLoanPage from '@/sections/loans/AutoLoanPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';
import AutoLoanGuideCallout from '@/components/loans/AutoLoanGuideCallout';

const faqs = [
  {
    question: 'How much car loan can I afford?',
    answer: 'A common rule is that your total vehicle expenses should not exceed 15-20% of your monthly take-home pay. Use our calculator to model your specific situation.',
  },
  {
    question: 'Is it better to lease or buy a car?',
    answer: 'Leasing has lower monthly payments but no ownership equity. Buying builds equity and you own the vehicle at the end. Our calculator compares both options.',
  },
  {
    question: 'Should I put a down payment on a car?',
    answer: 'Yes. A down payment reduces the loan amount, lowers monthly payments, and helps avoid being underwater on the loan.',
  },
];

export const metadata: Metadata = {
  title: 'Auto Loan Calculator | Estimate Monthly Car Payments',
  description: 'Calculate your monthly car loan payment, total interest, and vehicle cost. Includes trade-ins, down payments, and sales tax. Free auto financing tool.',
  keywords: ['auto loan calculator', 'car loan calculator', 'monthly car payment', 'vehicle financing', 'trade-in value calculator', 'auto loan interest'],
  alternates: {
    canonical: '/loans/auto-loan-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Auto Loan Calculator"
        description="Calculate your monthly car loan payment, total interest, and vehicle cost."
        url="/loans/auto-loan-calculator"
      />
      <AutoLoanPage />
      <AutoLoanGuideCallout currentCategory="auto" />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/auto-loan-calculator" />
    </>
  );
}
