import DebtConsolidationPage from '@/sections/loans/DebtConsolidationPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

export const metadata: Metadata = {
  title: 'Debt Consolidation Calculator – Loan Savings & Monthly Payment',
  description: 'Compare debt consolidation loan payments, interest savings, and repayment timelines using our free consolidation tool.',
  keywords: ['debt consolidation calculator', 'consolidation loan savings', 'debt payoff calculator', 'combine debt calculator', 'debt relief tool'],
  alternates: {
    canonical: '/loans/debt-consolidation-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Debt Consolidation Calculator"
        description="Compare debt consolidation loan payments, interest savings, and repayment timelines."
        url="/loans/debt-consolidation-calculator"
      />
      <DebtConsolidationPage />
      <RelatedCalculators currentPath="/loans/debt-consolidation-calculator" />
    </>
  );
}
