import BalanceTransferPage from '@/sections/credit/BalanceTransferPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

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
    </>
  );
}
