import { Metadata } from 'next';
import HomeLoanApprovalPage from '@/sections/loans/HomeLoanApprovalPage';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';
import AutoLoanGuideCallout from '@/components/loans/AutoLoanGuideCallout';

const faqs = [
  {
    question: 'How do lenders calculate how much home loan I can be approved for?',
    answer: 'Lenders use your gross monthly income, existing monthly debt payments, credit score, and down payment to determine your maximum Debt-to-Income (DTI) capacity. Most conventional loans target a 28% housing ratio and 36%–43% total back-end DTI.',
  },
  {
    question: 'What credit score is needed to get pre-approved for a home loan in 2026?',
    answer: 'Conventional loans generally require a minimum credit score of 620, while FHA loans allow scores as low as 580 with 3.5% down. Borrowers with scores of 740 or higher typically qualify for the lowest prime mortgage interest rates.',
  },
  {
    question: 'Does getting pre-approved for a home loan hurt my credit score?',
    answer: 'A formal mortgage pre-approval involves a hard credit inquiry, which usually lowers your score by fewer than 5 points temporarily. Multiple mortgage inquiries within a 14-to-45 day rate-shopping window count as a single inquiry under FICO scoring rules.',
  },
  {
    question: 'What happens after a mortgage underwriter conditionally approves my loan?',
    answer: 'Conditional approval means the underwriter verified your core income and credit, but needs final items—such as an updated bank statement, home appraisal, or homeowners insurance binder—before issuing the "Clear to Close."',
  },
];

export const metadata: Metadata = {
  title: 'Home Loan Approval & Credit Score Calculator (2026) – Pre-Approval Limit',
  description: 'Calculate how much home loan you can get approved for based on your income, monthly debts, down payment, and credit score tier in 2026.',
  keywords: [
    'home loan approval calculator',
    'home loan calculator with credit score',
    'home loan pre approval calculator',
    'home loan affordability calculator',
    'mortgage pre approval estimator 2026',
    'loan approval calculator'
  ],
  alternates: {
    canonical: '/loans/home-loan-approval-calculator',
  },
  openGraph: {
    title: 'Home Loan Approval & Credit Score Calculator (2026) – Pre-Approval Limit',
    description: 'Estimate your maximum home loan pre-approval amount and interest rate by credit score tier.',
    url: '/loans/home-loan-approval-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Home Loan Approval & Credit Score Calculator"
        description="Estimate your maximum home loan pre-approval amount, DTI affordability, and credit score interest rate impact."
        url="/loans/home-loan-approval-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'Home Loan Approval Calculator', url: '/loans/home-loan-approval-calculator' },
        ]}
      />
      <HomeLoanApprovalPage />
      <AutoLoanGuideCallout currentCategory="home" />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/home-loan-approval-calculator" />
    </>
  );
}
