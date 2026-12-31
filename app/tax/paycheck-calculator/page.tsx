import { Metadata } from 'next';
import PaycheckPage from '@/sections/salary-tax/PaycheckPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';

const faqs = [
  {
    question: 'Is this an exact paycheck withholding calculator?',
    answer: 'No. It estimates annual federal income tax and FICA for one wage earner, divided by payment frequency. Actual employer withholding depends on Form W-4, payroll rules and other deductions.',
  },
  {
    question: 'What payroll taxes may apply to a US paycheck?',
    answer: 'Federal income tax, Social Security and Medicare generally apply to covered wages. State and local taxes and other deductions may also apply. Additional Medicare liability depends on filing status and wages; employer withholding follows separate rules.',
  },
  {
    question: 'Why does take-home pay vary so dramatically by state?',
    answer: 'State and local taxes and other deductions vary by location. This federal-only calculator excludes those amounts; use the separate state pages for reviewed state estimates.',
  },
  {
    question: 'What is the difference between bi-weekly and semi-monthly pay periods?',
    answer: 'Biweekly schedules usually have 26 checks per year (occasionally 27). The calculator uses 26. Semimonthly schedules have 24 checks per year.',
  },
];

export const metadata: Metadata = {
  title: 'Paycheck Calculator (2026–2027) – Federal Take-Home Estimate',
  description: 'Estimate take-home pay after federal income tax and FICA for 2026 or 2027. State and local taxes are excluded; separate state calculators are linked.',
  keywords: [
    'paycheck calculator',
    'salary after tax 2026', 'salary after tax 2027',
    'take home pay calculator',
    'net pay estimator',
    'biweekly paycheck calculator',
    'state paycheck calculator',
    'federal paycheck estimate'
  ],
  alternates: {
    canonical: '/tax/paycheck-calculator',
  },
  openGraph: {
    title: 'Paycheck Calculator (2026–2027) – Federal Take-Home Estimate',
    description: 'Estimate federal income tax and FICA for 2026 or 2027, before state/local taxes.',
    url: '/tax/paycheck-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Paycheck Calculator"
        description="Estimate annual federal income tax and FICA averaged over pay periods; excludes state and local taxes."
        url="/tax/paycheck-calculator"
      />
      <FaqSchema faqs={faqs} />
      <PaycheckPage />
      <TaxRelatedCalculators currentPath="/tax/paycheck-calculator" />
      <CalculatorFaq faqs={faqs} />
    </>
  );
}
