import DebtToIncomePage from '@/sections/loans/DebtToIncomePage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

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
    </>
  );
}
