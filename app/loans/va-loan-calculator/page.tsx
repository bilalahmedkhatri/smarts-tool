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
    question: 'How is the VA Funding Fee calculated in 2026?',
    answer: 'For purchase loans with less than 5% down, the VA Funding Fee is 2.15% for first-time use and 3.30% for subsequent use. Putting 5%–9.9% down lowers the fee to 1.50%, and 10%+ down lowers it to 1.25%.',
  },
  {
    question: 'Who is exempt from paying the VA loan funding fee?',
    answer: 'Veterans receiving VA disability compensation for a service-connected disability, active-duty service members awarded a Purple Heart, and eligible surviving spouses pay a $0 VA Funding Fee.',
  },
  {
    question: 'Do VA home loans require monthly PMI or mortgage insurance?',
    answer: 'No. One of the biggest benefits of a VA home loan is $0 down payment eligibility combined with $0 monthly Private Mortgage Insurance (PMI) or MIP, saving borrowers hundreds of dollars every month.',
  },
  {
    question: 'How do VA home loan closing costs and seller assist work?',
    answer: 'VA closing costs typically range from 2% to 4% of the purchase price, though the VA limits lender-charged origination fees to 1%. Sellers can also contribute up to 4% of the home price in VA seller concessions.',
  },
  {
    question: 'How does VA home loan income and DTI calculation work?',
    answer: 'VA underwriting evaluates both your Debt-to-Income (DTI) ratio (typically targeting 41% or below) and your monthly Residual Income—the cash left over each month after major debts, taxes, and estimated utility costs.',
  },
];

export const metadata: Metadata = {
  title: 'VA Home Loan Calculator (2026) – PITI, Funding Fee & Disability Exempt',
  description: 'Calculate your 2026 VA home loan monthly payment with $0 down, $0 monthly PMI, VA Funding Fee (2.15% / 3.30%), disability exemption, taxes, and closing costs.',
  keywords: [
    'va home loan calculator',
    'va home loan mortgage calculator',
    'va home loan payment calculator',
    'va home loan funding fee calculator',
    'va home loan closing cost calculator',
    'va home loan income calculator',
    'disabled va home loan calculator',
    'va 100 disability home loan calculator',
    'va home loan calculator with piti',
    'va home loan dti calculator'
  ],
  alternates: {
    canonical: '/loans/va-loan-calculator',
  },
  openGraph: {
    title: 'VA Home Loan Calculator (2026) – PITI, Funding Fee & Disability Exempt',
    description: 'Estimate your 2026 VA mortgage payment with $0 down, $0 monthly PMI, and VA Funding Fee options.',
    url: '/loans/va-loan-calculator',
    type: 'website',
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <CalculatorSchema
        name="VA Home Loan Calculator"
        description="Calculate monthly VA mortgage payments with 0% down, no monthly PMI, VA Funding Fee chart, and disability exemption."
        url="/loans/va-loan-calculator"
      />
      <FaqSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Loans', url: '/loans/loan-comparison' },
          { name: 'VA Home Loan Calculator', url: '/loans/va-loan-calculator' },
        ]}
      />

      <div className=" pt-8 px-4 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            VA Home Loan Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Calculate your VA monthly PITI payment with $0 down payment, $0 monthly PMI, 2026 VA Funding Fee rates, and disability exemptions.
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
          benchmarkRule="Aligned with 2026 U.S. Department of Veterans Affairs (VA.gov) Funding Fee Schedule"
        />

        <GovernmentLoanCalculator
          program="va"
          title="VA Home Loan Calculator"
          subtitle="Estimate VA payments with 0% down and Funding Fee options"
          seoContent={
            <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                2026 VA Home Loan Rules: Funding Fee Chart, Disability Exemptions &amp; PITI
              </h2>
              <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
                <p>
                  Guaranteed by the U.S. Department of Veterans Affairs, a <strong>VA home loan</strong> gives eligible active-duty service members, veterans, and surviving spouses unmatched purchasing power with <strong>0% down payment</strong> and <strong>no monthly mortgage insurance</strong>.
                </p>
                <ul>
                  <li><strong>First-Time VA Loan (&lt;5% down):</strong> 2.15% Funding Fee (or $0 if VA disability exempt).</li>
                  <li><strong>Subsequent VA Loan (&lt;5% down):</strong> 3.30% Funding Fee (drops to 1.50% with 5% down, or 1.25% with 10%+ down).</li>
                  <li><strong>No Loan Limits for Full Entitlement:</strong> Veterans with full VA entitlement have no county loan cap.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Next Step:</strong> Check your qualifying debt ratios with our <Link href="/loans/debt-to-income-calculator" className="text-blue-600 font-bold underline">Debt-to-Income (DTI) Calculator</Link> or compare against an <Link href="/loans/fha-loan-calculator" className="text-blue-600 font-bold underline">FHA Loan</Link>.
                </span>
              </div>
            </section>
          }
        />

        <CalculatorFaq faqs={faqs} />
        <RelatedCalculators currentPath="/loans/va-loan-calculator" />
      </div>
    </main>
  );
}
