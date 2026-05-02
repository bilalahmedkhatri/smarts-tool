import PaycheckPage from '@/sections/salary-tax/PaycheckPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: 'Paycheck Calculator – Salary After Tax Estimate 2026',
  description: 'Calculate net salary, paycheck deductions, and take-home pay after federal taxes for 2026. Includes FICA and standard deduction estimates.',
  keywords: ['paycheck calculator', 'salary after tax', 'take home pay calculator', 'net pay estimator', 'biweekly paycheck calculator', '2026 tax withholding'],
  alternates: {
    canonical: '/tax/paycheck-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="Paycheck Calculator"
        description="Estimate your paycheck after federal taxes, FICA deductions, and benefits."
        url="/tax/paycheck-calculator"
      />
      <PaycheckPage />
    </>
  );
}
