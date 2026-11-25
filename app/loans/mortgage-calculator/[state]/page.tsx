import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { US_STATES_MORTGAGE_DATA, getStateMortgageInfo } from '@/lib/data/us-states-mortgage-2026';
import StateMortgageInteractive from '@/components/mortgage/StateMortgageInteractive';
import MortgageStateDirectoryGrid from '@/components/mortgage/MortgageStateDirectoryGrid';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import HowToSchema, { HowToStep } from '@/components/HowToSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import RelatedCalculators from '@/components/RelatedCalculators';
import { ChevronRight, ShieldCheck, Layers } from 'lucide-react';

interface Props {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  return US_STATES_MORTGAGE_DATA.map((state) => ({
    state: state.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const stateInfo = getStateMortgageInfo(slug);
  if (!stateInfo) return { title: 'State Not Found' };

  const taxPct = (stateInfo.effectivePropertyTaxRate * 100).toFixed(2);

  return {
    title: `${stateInfo.name} Mortgage & Home Loan Calculator (2026) – ${taxPct}% Property Tax`,
    description: `Calculate monthly mortgage and home loan payments in ${stateInfo.name} for 2026. Pre-loaded with ${stateInfo.name}'s ${taxPct}% effective property tax rate, $${stateInfo.avgHomeInsuranceYearly.toLocaleString()}/yr average insurance, and PMI.`,
    keywords: [
      `${stateInfo.name.toLowerCase()} mortgage calculator`,
      `home loan calculator ${stateInfo.name.toLowerCase()}`,
      `home loan calculator ${stateInfo.abbr.toLowerCase()}`,
      `${stateInfo.name.toLowerCase()} property tax calculator`,
      `${stateInfo.name.toLowerCase()} home loan calculator 2026`,
      `${stateInfo.abbr.toLowerCase()} mortgage payment estimator`,
    ],
    alternates: {
      canonical: `/loans/mortgage-calculator/${stateInfo.slug}`,
    },
    openGraph: {
      title: `${stateInfo.name} Mortgage & Home Loan Calculator (2026) – Property Taxes & PITI`,
      description: `Estimate your true monthly home loan payment in ${stateInfo.name} with local 2026 property tax and insurance benchmarks.`,
      url: `/loans/mortgage-calculator/${stateInfo.slug}`,
      type: 'website',
    },
  };
}

export default async function StateMortgagePage({ params }: Props) {
  const { state: slug } = await params;
  const stateInfo = getStateMortgageInfo(slug);
  if (!stateInfo) notFound();

  const taxPct = (stateInfo.effectivePropertyTaxRate * 100).toFixed(2);
  const defaultLoan = stateInfo.medianHomePrice * 0.8;
  const monthlyTax = (stateInfo.medianHomePrice * stateInfo.effectivePropertyTaxRate) / 12;
  const monthlyIns = stateInfo.avgHomeInsuranceYearly / 12;

  const computeTerm = (years: number, rate: number) => {
    const r = rate / 100 / 12;
    const n = years * 12;
    const factor = Math.pow(1 + r, n);
    const pi = defaultLoan * ((r * factor) / (factor - 1));
    const totalInterest = pi * n - defaultLoan;
    return { pi, totalPiti: pi + monthlyTax + monthlyIns, totalInterest };
  };

  const term30 = computeTerm(30, 6.5);
  const term15 = computeTerm(15, 5.85);

  const howToSteps: HowToStep[] = [
    {
      name: `Enter ${stateInfo.name} Home Purchase Price`,
      text: `Adjust the purchase price from ${stateInfo.name}'s $${stateInfo.medianHomePrice.toLocaleString()} median benchmark to match your target home.`,
    },
    {
      name: 'Set Your Down Payment Percentage',
      text: 'Choose 20% down to avoid Private Mortgage Insurance (PMI), or enter a lower down payment to see estimated PMI costs.',
    },
    {
      name: 'Select Interest Rate and Loan Term',
      text: 'Compare 30-year fixed vs 15-year fixed terms with current 2026 mortgage interest rates.',
    },
    {
      name: `Review ${stateInfo.name} Property Tax & Insurance Escrow`,
      text: `See how ${stateInfo.name}'s ${taxPct}% effective property tax rate and $${stateInfo.avgHomeInsuranceYearly.toLocaleString()}/yr insurance affect your monthly PITI.`,
    },
  ];

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Mortgage Calculator', url: '/loans/mortgage-calculator' },
    { name: stateInfo.name, url: `/loans/mortgage-calculator/${stateInfo.slug}` },
  ];

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <CalculatorSchema
        name={`${stateInfo.name} Mortgage Calculator`}
        description={`Calculate monthly mortgage payments in ${stateInfo.name} including principal, interest, ${taxPct}% property tax, and insurance.`}
        url={`/loans/mortgage-calculator/${stateInfo.slug}`}
      />
      <FaqSchema faqs={stateInfo.faqs} />
      <HowToSchema
        name={`How to Calculate a ${stateInfo.name} Mortgage Payment`}
        description={`Step-by-step instructions to estimate PITI mortgage payments in ${stateInfo.name}.`}
        steps={howToSteps}
      />
      <BreadcrumbSchema items={breadcrumbs} />

      <div className="max-w-7xl mx-auto pt-6 px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 font-medium">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/loans/mortgage-calculator" className="hover:text-blue-600 transition-colors">Mortgage Calculator</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold">{stateInfo.name}</span>
        </nav>

        <div className="mb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-black uppercase tracking-wider">
              {stateInfo.abbr} Housing Market
            </span>
            <span className="px-3 py-1 bg-slate-200 text-slate-800 rounded-lg text-xs font-black uppercase tracking-wider">
              {taxPct}% Effective Property Tax
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
              Median Home: ${stateInfo.medianHomePrice.toLocaleString()}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {stateInfo.name} Mortgage Calculator (2026)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed font-medium">
            Calculate your monthly house payment in {stateInfo.name} with local 2026 property tax rates ({taxPct}%), homeowners insurance (${stateInfo.avgHomeInsuranceYearly.toLocaleString()}/yr avg.), and PMI estimates.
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
          benchmarkRule={`Calibrated to 2026 ${stateInfo.name} Property Tax & Insurance Benchmarks`}
        />

        <StateMortgageInteractive stateInfo={stateInfo} />

        {/* State Worked Comparison Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm my-12 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {stateInfo.name} Median Home Scenario: 30-Year vs 15-Year Fixed
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Based on {stateInfo.name}&apos;s median home price of ${stateInfo.medianHomePrice.toLocaleString()} with 20% down (${defaultLoan.toLocaleString()} loan).
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3 sm:p-4">Cost Component</th>
                  <th className="p-3 sm:p-4 bg-blue-50/70 text-blue-950 font-black">30-Year Fixed (6.50%)</th>
                  <th className="p-3 sm:p-4 bg-emerald-50/70 text-emerald-950 font-black">15-Year Fixed (5.85%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                <tr>
                  <td className="p-3 sm:p-4 text-slate-800">Monthly Principal &amp; Interest</td>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">${term30.pi.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">${term15.pi.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 text-slate-800">{stateInfo.name} Property Tax ({taxPct}%)</td>
                  <td className="p-3 sm:p-4">${monthlyTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="p-3 sm:p-4">${monthlyTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 text-slate-800">Homeowners Insurance</td>
                  <td className="p-3 sm:p-4">${monthlyIns.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  <td className="p-3 sm:p-4">${monthlyIns.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                </tr>
                <tr className="bg-slate-50/80 font-bold">
                  <td className="p-3 sm:p-4 text-slate-900">Total Monthly PITI</td>
                  <td className="p-3 sm:p-4 text-blue-700 font-black">${term30.totalPiti.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-black">${term15.totalPiti.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 text-slate-800">Total Lifetime Interest</td>
                  <td className="p-3 sm:p-4 text-rose-600 font-bold">${Math.round(term30.totalInterest).toLocaleString()}</td>
                  <td className="p-3 sm:p-4 text-emerald-600 font-bold">${Math.round(term15.totalInterest).toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* State Property Tax & Homestead Overview */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm my-12 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {stateInfo.name} Property Taxes &amp; Homestead Rules
              </h2>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {stateInfo.closingNote}
          </p>

          <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-100 text-xs sm:text-sm text-blue-950 space-y-1">
            <div className="flex items-center gap-2 font-black text-blue-900">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>{stateInfo.name} Homestead Exemption &amp; Relief:</span>
            </div>
            <p>{stateInfo.homesteadExemption}</p>
          </div>
        </section>

        {stateInfo.faqs && stateInfo.faqs.length > 0 && (
          <CalculatorFaq faqs={stateInfo.faqs} />
        )}

        <MortgageStateDirectoryGrid
          currentStateSlug={stateInfo.slug}
          title="Explore Property Tax & Mortgage Rates by State"
          subtitle={`Compare ${stateInfo.name} housing costs and property taxes with other US states.`}
        />

        <RelatedCalculators currentPath="/loans/mortgage-calculator" />
      </div>
    </main>
  );
}
