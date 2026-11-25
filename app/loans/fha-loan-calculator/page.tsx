import { Metadata } from 'next';
import GovernmentLoanCalculator from '@/components/loans/GovernmentLoanCalculator';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

const faqs = [
  {
    question: 'How is FHA home loan mortgage insurance (MIP) calculated in 2026?',
    answer: 'FHA loans require two types of mortgage insurance: a 1.75% Upfront Mortgage Insurance Premium (UFMIP) typically rolled into your loan balance, and an annual MIP—typically 0.55% for standard 30-year loans with 3.5% down—divided into 12 monthly payments.',
  },
  {
    question: 'What is the minimum down payment for an FHA home loan?',
    answer: 'Under HUD guidelines, borrowers with a credit score of 580 or higher qualify for a 3.5% minimum down payment. Borrowers with credit scores between 500 and 579 must put at least 10% down.',
  },
  {
    question: 'What are the 2026 FHA loan limits?',
    answer: 'For 2026, the HUD 1-unit FHA loan limit floor is $541,287 in standard-cost counties and rises up to a $1,249,125 ceiling in designated high-cost housing markets.',
  },
  {
    question: 'Can I use an FHA loan for a manufactured or mobile home?',
    answer: 'Yes. FHA Title II loans cover manufactured homes built after June 15, 1976, provided the home is on a permanent foundation and titled as real estate. FHA Title I loans also cover chattel/mobile homes on leased lots.',
  },
  {
    question: 'How much are FHA home loan closing costs?',
    answer: 'FHA closing costs generally range from 2% to 5% of the purchase price, covering lender origination, FHA appraisal, title insurance, and prepaid escrow reserves. Sellers are permitted to contribute up to 6% toward buyer closing costs.',
  },
];

export const metadata: Metadata = {
  title: 'FHA Home Loan Calculator (2026) – MIP, 3.5% Down Payment & Closing Costs',
  description: 'Calculate your monthly FHA home loan payment including 1.75% upfront MIP, 0.55% annual MIP, property taxes, insurance, extra payments, and 2026 HUD limits.',
  keywords: [
    'fha home loan calculator',
    'fha home loan down payment calculator',
    'fha home loan closing cost calculator',
    'fha home loan pmi calculator',
    'fha manufactured home loan calculator',
    'fha mobile home loan calculator',
    'fha home loan calculator additional payments',
    'home loan calculator fha'
  ],
  alternates: {
    canonical: '/loans/fha-loan-calculator',
  },
  openGraph: {
    title: 'FHA Home Loan Calculator (2026) – MIP, Down Payment & Closing Costs',
    description: 'Estimate your 2026 FHA monthly mortgage payment, upfront & annual MIP, and compare FHA vs VA vs USDA vs Conventional.',
    url: '/loans/fha-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <CalculatorSchema
        name="FHA Home Loan Calculator"
        description="Calculate monthly FHA mortgage payments with 1.75% upfront MIP, 0.55% annual MIP, taxes, insurance, and extra payments."
        url="/loans/fha-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'FHA Home Loan Calculator', url: '/loans/fha-loan-calculator' },
        ]}
      />

      <div className=" pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            FHA Home Loan Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Calculate your FHA monthly payment, 3.5% down payment, 1.75% upfront MIP, 0.55% monthly MIP, and closing costs under 2026 HUD rules.
          </p>
        </div>

        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="Ashaaz Ahmed"
          authorRole="Financial Advisor & Content Strategist"
          authorHref="/contributors/ashaaz-ahmed"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule="Updated for 2026 HUD FHA Limits ($541,287 Floor / $1,249,125 Ceiling)"
        />

        <GovernmentLoanCalculator
          program="fha"
          title="FHA Home Loan Calculator"
          subtitle="Estimate FHA payments with MIP and 2026 HUD limits"
          seoContent={
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                2026 FHA Home Loan Rules: MIP, Down Payment &amp; Closing Costs
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Insured by the Federal Housing Administration (HUD), an <strong>FHA home loan</strong> is one of the most accessible financing options for first-time homebuyers, manufactured home buyers, and borrowers with fair credit scores.
                </p>
                <ul>
                  <li><strong>2026 FHA Loan Limits:</strong> Standard county floor is <strong>$541,287</strong> (1-unit), rising to <strong>$1,249,125</strong> in high-cost areas.</li>
                  <li><strong>Upfront MIP (1.75%):</strong> Charged once at closing and usually financed into the loan balance.</li>
                  <li><strong>Annual MIP (0.55%):</strong> Paid monthly; lasts for the full loan term if you put less than 10% down, or 11 years if you put 10% or more down.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Compare Programs:</strong> If you are eligible for military benefits, check our <Link href="/loans/va-loan-calculator" className="text-blue-600 font-bold underline">VA Home Loan Calculator</Link> ($0 down, $0 monthly MIP). For rural/suburban buyers, try the <Link href="/loans/usda-loan-calculator" className="text-blue-600 font-bold underline">USDA Home Loan Calculator</Link>.
                </span>
              </div>
            </section>
          }
        />

        <CalculatorFaq faqs={faqs} />
        <RelatedCalculators currentPath="/loans/fha-loan-calculator" />
      </div>
    </main>
  );
}
