import { Metadata } from 'next';
import HomeImprovementPage from '@/sections/loans/HomeImprovementPage';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What is the best loan for home improvements in 2026?',
    answer: 'If you have strong home equity, a fixed-rate Home Equity Loan or HELOC usually offers the lowest interest rate. If you prefer not to use your home as collateral or need fast funding under $50,000, an unsecured personal loan is faster. Buyers purchasing a fixer-upper can use an FHA 203(k) loan.',
  },
  {
    question: 'How does an FHA 203(k) renovation loan work?',
    answer: 'An FHA 203(k) loan combines your home purchase (or refinance) and repair budget into one mortgage with as little as 3.5% down on the total acquisition cost. Limited 203(k) covers non-structural repairs up to $75,000, while Standard 203(k) covers major structural renovations over $5,000.',
  },
  {
    question: 'Are home improvement loan interest payments tax-deductible?',
    answer: 'Interest on a Home Equity Loan or HELOC is generally tax-deductible if the funds are used to buy, build, or substantially improve the home securing the loan and you itemize deductions. Unsecured personal loan interest is not tax-deductible.',
  },
  {
    question: 'How do home construction loans work during building?',
    answer: 'Home construction loans typically start as short-term, interest-only loans during the building phase, paying contractors in scheduled draws as inspections pass, before converting to a permanent 15- or 30-year mortgage.',
  },
];

export const metadata: Metadata = {
  title: 'Home Improvement & Renovation Loan Calculator (2026) – Compare Options',
  description: 'Calculate monthly payments for home improvement, renovation, and construction loans. Compare Personal Loans, Home Equity Loans, and FHA 203(k) financing.',
  keywords: [
    'home improvement loan calculator',
    'home renovation loan calculator',
    'home construction loan calculator',
    'fha home improvement loan calculator',
    'remodel loan payment estimator 2026'
  ],
  alternates: {
    canonical: '/loans/home-improvement-loan-calculator',
  },
  openGraph: {
    title: 'Home Improvement & Renovation Loan Calculator (2026)',
    description: 'Compare monthly payments across Personal Loans, Home Equity Loans, and FHA 203(k) renovation loans.',
    url: '/loans/home-improvement-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Home Improvement & Renovation Loan Calculator"
        description="Calculate monthly payments and compare financing options for home renovations, remodeling, and construction."
        url="/loans/home-improvement-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'Home Improvement Loan Calculator', url: '/loans/home-improvement-loan-calculator' },
        ]}
      />
      <HomeImprovementPage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/home-improvement-loan-calculator" />
    </>
  );
}
