import { Metadata } from 'next';
import DebtToIncomePage from '@/sections/loans/DebtToIncomePage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What DTI ratio do lenders look for?',
    answer: 'Most lenders prefer a DTI ratio below 36%, with no more than 28% going to housing costs. A DTI below 43% is generally the maximum for qualified mortgage loans.',
  },
  {
    question: 'Can I get a mortgage with a high DTI?',
    answer: 'Some lenders accept DTIs up to 50% for certain loan programs, but a lower DTI improves your chances and may get you a better interest rate.',
  },
  {
    question: 'How fast can I lower my DTI ratio?',
    answer: 'You can lower your DTI by paying down existing debts, increasing your income, or avoiding new debt. Our calculator shows how changes affect your monthly ratio instantly.',
  },
];

export const metadata: Metadata = {
  title: 'Debt-to-Income Ratio Calculator – DTI Mortgage Approval Estimate',
  description: 'Calculate your Debt-to-Income (DTI) ratio to see if you qualify for a mortgage or personal loan. Factor in current and future debts.',
  keywords: ['DTI calculator', 'debt to income ratio', 'mortgage qualification calculator', 'loan approval estimator', 'borrowing power calculator'],
  alternates: {
    canonical: '/loans/debt-to-income-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Debt-to-Income Ratio Calculator"
        description="Calculate your Debt-to-Income (DTI) ratio to see if you qualify for a mortgage or personal loan."
        url="/loans/debt-to-income-calculator"
      />
      <DebtToIncomePage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/debt-to-income-calculator" />
    </>
  );
}
