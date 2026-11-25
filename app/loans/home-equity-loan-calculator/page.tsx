import { Metadata } from 'next';
import HomeEquityPage from '@/sections/loans/HomeEquityPage';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'How much home equity can I borrow with a home equity loan?',
    answer: 'Most lenders allow you to borrow up to 80% or 85% of your home\'s appraised value minus your remaining first mortgage balance (known as Combined Loan-to-Value or CLTV). For example, on a $450,000 home with a $250,000 mortgage, an 85% CLTV limit allows up to $132,500.',
  },
  {
    question: 'What is the difference between a home equity loan and a HELOC?',
    answer: 'A home equity loan provides a single lump-sum payout with a fixed interest rate and fixed monthly payments over 5 to 30 years. A Home Equity Line of Credit (HELOC) works like a revolving credit card with a variable interest rate and a 10-year draw period.',
  },
  {
    question: 'How is the Loan-to-Value (LTV) ratio calculated for a home?',
    answer: 'Divide your current mortgage balance by your home\'s current market value and multiply by 100. If you owe $250,000 on a $450,000 home, your current LTV is 55.6%, meaning you hold 44.4% equity.',
  },
  {
    question: 'Are home equity loan interest payments tax-deductible in 2026?',
    answer: 'Under IRS rules, home equity loan interest is deductible only if the borrowed funds are used to buy, build, or substantially improve the home securing the loan, and you itemize deductions within statutory mortgage debt limits.',
  },
];

export const metadata: Metadata = {
  title: 'Home Equity Loan & LTV Calculator (2026) – Payment & Borrowing Limit',
  description: 'Calculate your monthly home equity loan payment, total interest, payoff schedule, and maximum borrowing power using 80%–85% CLTV limits.',
  keywords: [
    'home equity loan calculator',
    'home equity loan payment calculator',
    'home equity loan rates calculator',
    'home equity loan payoff calculator',
    'loan to value calculator home',
    'cltv calculator 2026'
  ],
  alternates: {
    canonical: '/loans/home-equity-loan-calculator',
  },
  openGraph: {
    title: 'Home Equity Loan & LTV Calculator (2026) – Payment & Borrowing Limit',
    description: 'Estimate your monthly home equity loan payment and check your Combined LTV (CLTV) eligibility in seconds.',
    url: '/loans/home-equity-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Home Equity Loan & LTV Calculator"
        description="Calculate monthly home equity loan payments, total interest, and maximum borrowable equity based on CLTV."
        url="/loans/home-equity-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'Home Equity Loan Calculator', url: '/loans/home-equity-loan-calculator' },
        ]}
      />
      <HomeEquityPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/home-equity-loan-calculator" />
    </>
  );
}
