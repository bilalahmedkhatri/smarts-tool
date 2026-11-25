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
    question: 'What are the 2026 USDA home loan guarantee fees?',
    answer: 'Under USDA Rural Development guidelines, guaranteed home loans carry a 1.00% Upfront Guarantee Fee (which can be rolled into your total loan) and a 0.35% Annual Fee divided into 12 monthly payments.',
  },
  {
    question: 'How is USDA home loan income calculated for eligibility?',
    answer: 'USDA evaluates total adjusted household income—combining the income of all adult household members (18+), even those not on the mortgage—and requires it to stay at or below 115% of the local Area Median Income (AMI).',
  },
  {
    question: 'Can I buy a manufactured home with a USDA loan?',
    answer: 'Yes. USDA Rural Development allows financing for new Energy Star-certified manufactured homes on permanent foundations in eligible rural or suburban areas, though existing older mobile homes generally do not qualify.',
  },
  {
    question: 'How much are USDA home loan closing costs?',
    answer: 'USDA closing costs typically run 2% to 5% of the loan amount. Borrowers can cover closing costs using seller concessions (up to 6%), gift funds, or by financing closing costs if the home appraises above the purchase price.',
  },
];

export const metadata: Metadata = {
  title: 'USDA Home Loan Calculator (2026) – 0% Down, Guarantee Fee & Closing Costs',
  description: 'Calculate your 2026 USDA rural home loan payment with 0% down, 1.00% upfront guarantee fee, 0.35% annual fee, taxes, insurance, and closing costs.',
  keywords: [
    'usda home loan calculator',
    'usda home loan payment calculator',
    'usda home loan and closing cost calculator',
    'usda home loan mortgage insurance calculator',
    'usda rural home loan calculator',
    'usda manufactured home loan calculator',
    'how is usda home loan income calculated',
    'home loan calculator usda'
  ],
  alternates: {
    canonical: '/loans/usda-loan-calculator',
  },
  openGraph: {
    title: 'USDA Home Loan Calculator (2026) – 0% Down & Guarantee Fees',
    description: 'Estimate your 2026 USDA rural home loan payment, 1% upfront fee, and 0.35% annual fee.',
    url: '/loans/usda-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <CalculatorSchema
        name="USDA Home Loan Calculator"
        description="Calculate monthly USDA rural home loan payments with 0% down, 1.00% upfront guarantee fee, and 0.35% annual fee."
        url="/loans/usda-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'USDA Home Loan Calculator', url: '/loans/usda-loan-calculator' },
        ]}
      />

      <div className=" pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            USDA Home Loan Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Calculate your USDA rural &amp; suburban home loan payment with 0% down, 1.00% upfront guarantee fee, 0.35% annual fee, and closing costs.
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
          benchmarkRule="Updated for 2026 USDA Rural Development (RD.USDA.gov) Guarantee Fee Rules"
        />

        <GovernmentLoanCalculator
          program="usda"
          title="USDA Home Loan Calculator"
          subtitle="Estimate USDA payments with 0% down and 0.35% annual fee"
          seoContent={
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                2026 USDA Home Loan Rules: Guarantee Fees, Income Limits &amp; Closing Costs
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Backed by the U.S. Department of Agriculture, a <strong>USDA Single Family Housing Guaranteed Loan</strong> enables eligible low-to-moderate-income buyers in rural and qualifying suburban areas to buy a home with <strong>0% down payment</strong>.
                </p>
                <ul>
                  <li><strong>1.00% Upfront Guarantee Fee:</strong> Lower than FHA&apos;s 1.75% UFMIP, and can be rolled directly into your loan.</li>
                  <li><strong>0.35% Annual Fee:</strong> Divided monthly—significantly cheaper than FHA&apos;s 0.55% MIP or conventional PMI.</li>
                  <li><strong>Household Income Cap:</strong> Total adult household income must fall within 115% of the local Area Median Income.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Compare Alternatives:</strong> Check your pre-approval eligibility with our <Link href="/loans/home-loan-approval-calculator" className="text-blue-600 font-bold underline">Home Loan Approval Calculator</Link> or compare with an <Link href="/loans/fha-loan-calculator" className="text-blue-600 font-bold underline">FHA Loan</Link>.
                </span>
              </div>
            </section>
          }
        />

        <CalculatorFaq faqs={faqs} />
        <RelatedCalculators currentPath="/loans/usda-loan-calculator" />
      </div>
    </main>
  );
}
