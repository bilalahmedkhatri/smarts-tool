import { Metadata } from 'next';
import MortgagePage from '@/sections/mortgage/MortgagePage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import HowToSchema, { HowToStep } from '@/components/HowToSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

const faqs = [
  {
    question: 'What does PITI stand for in a mortgage payment?',
    answer: 'PITI stands for Principal, Interest, Taxes, and Insurance. These four components make up your total monthly housing obligation. Principal pays down your borrowed loan balance, interest compensates the lender, property taxes fund local government services, and homeowners insurance protects against property damage.',
  },
  {
    question: 'How do property taxes affect my monthly mortgage payment?',
    answer: 'Property taxes are billed annually by your local municipality but are typically divided into 12 equal installments and added to your monthly mortgage payment via an escrow account. Depending on your state and county, property taxes can add between $200 and $1,000+ to your monthly housing expense.',
  },
  {
    question: 'What is Private Mortgage Insurance (PMI) and how does it cancel?',
    answer: 'Private Mortgage Insurance (PMI) is required on conventional loans when putting down less than 20%. Under the federal Homeowners Protection Act of 1998 (HPA), you can request PMI cancellation once your loan balance reaches 80% LTV, provided you have a good payment history, no junior liens, and appraisal proof the property has not declined. Lenders must automatically terminate PMI at 78% LTV. Note that FHA loans have Mortgage Insurance Premiums (MIP) that do NOT cancel at 80% and typically remain for the life of the loan if putting down less than 10%.',
  },
  {
    question: 'Is it better to choose a 15-year or 30-year fixed mortgage?',
    answer: 'A 30-year fixed mortgage offers lower monthly payments and greater financial flexibility, making it easier to qualify for a loan. A 15-year mortgage requires higher monthly payments but comes with a lower interest rate and cuts total lifetime interest costs by more than 50%, saving hundreds of thousands of dollars.',
  },
  {
    question: 'What is the 28/36 rule for mortgage affordability?',
    answer: 'The 28/36 rule is an underwriting standard stating that your monthly mortgage payment (PITI) should not exceed 28% of your gross monthly income (front-end ratio), and your total debt obligations (mortgage, auto loans, student loans, and credit cards) should not exceed 36% of gross income (back-end ratio).',
  },
  {
    question: 'What interest rate should I use for estimating payments in 2026?',
    answer: 'Mortgage interest rates fluctuate based on Federal Reserve policy, inflation benchmarks, and individual credit scores. In 2026, 30-year fixed rates for prime borrowers (credit score 740+) generally hover in the low-to-mid 6% range. Check current daily lender averages for the most accurate quote before locking in.',
  },
];

const howToSteps: HowToStep[] = [
  {
    name: 'Enter Home Purchase Price',
    text: 'Input the target purchase price of the residential property you plan to buy.',
  },
  {
    name: 'Specify Your Down Payment Amount',
    text: 'Enter down payment dollars or percentage. Entering 20% or more eliminates Private Mortgage Insurance (PMI).',
  },
  {
    name: 'Choose Your Loan Term and Interest Rate',
    text: 'Select 15-year or 30-year fixed terms and enter current market interest rates matching your credit profile.',
  },
  {
    name: 'Add Property Taxes and Hazard Insurance',
    text: 'Include estimated local property tax rates, homeowners insurance premiums, and HOA dues for a true all-in PITI estimate.',
  },
  {
    name: 'Examine Amortization Schedule and Payoff Trajectory',
    text: 'Review the year-by-year principal vs. interest breakdown and total interest paid over the life of the loan.',
  },
];

export const metadata: Metadata = {
  title: 'Mortgage Calculator with PMI, Taxes & Insurance (2026)',
  description: 'Calculate your true monthly mortgage payment including principal, interest, property taxes, homeowners insurance, and PMI. Free 2026 amortization tool.',
  keywords: [
    'mortgage calculator',
    'mortgage calculator with pmi and taxes',
    'house payment calculator',
    'monthly mortgage calculator',
    'home loan estimator 2026',
    'amortization schedule'
  ],
  alternates: {
    canonical: '/loans/mortgage-calculator',
  },
  openGraph: {
    title: 'Mortgage Calculator with PMI, Taxes & Insurance (2026)',
    description: 'Calculate your true monthly mortgage payment including principal, interest, property taxes, homeowners insurance, and PMI.',
    url: '/loans/mortgage-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Mortgage Calculator with PMI, Taxes & Insurance"
        description="Calculate monthly mortgage payments including principal, interest, property taxes, hazard insurance, and PMI."
        url="/loans/mortgage-calculator"
      />
      <FaqSchema faqs={faqs} />
      <HowToSchema
        name="How to Calculate Your Monthly Mortgage Payment"
        description="Step-by-step method to estimate your complete monthly housing payment including PITI."
        steps={howToSteps}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'Mortgage Calculator', url: '/loans/mortgage-calculator' },
        ]}
      />
      <MortgagePage />
      <CalculatorFaq faqs={faqs} />
      <RelatedCalculators currentPath="/loans/mortgage-calculator" />
    </>
  );
}

