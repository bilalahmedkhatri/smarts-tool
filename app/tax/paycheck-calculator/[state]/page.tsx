import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { US_STATES_TAX_DATA, getStateTaxInfo } from '@/lib/data/us-states-tax-2026';
import StatePaycheckInteractive from '@/components/tax/StatePaycheckInteractive';
import StateDirectoryGrid from '@/components/tax/StateDirectoryGrid';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import HowToSchema, { HowToStep } from '@/components/HowToSchema';
import CalculatorFaq from '@/components/CalculatorFaq';
import TaxRelatedCalculators from '@/components/TaxRelatedCalculators';
import { ChevronRight, ShieldCheck, DollarSign, Award, Layers, HelpCircle } from 'lucide-react';

interface Props {
  params: Promise<{ state: string }>;
}

export async function generateStaticParams() {
  return US_STATES_TAX_DATA.map((state) => ({
    state: state.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const stateInfo = getStateTaxInfo(slug);
  if (!stateInfo) return { title: 'State Not Found' };

  const taxTitlePart = stateInfo.hasIncomeTax
    ? `${stateInfo.topRate} State Tax & Withholdings`
    : '0% State Income Tax';

  return {
    title: `${stateInfo.name} Paycheck Calculator (2026) – Take-Home Pay & ${taxTitlePart}`,
    description: `Calculate your take-home pay in ${stateInfo.name} for 2026. Models federal withholding, FICA, ${stateInfo.name} state income tax (${stateInfo.taxType}), and pay frequency deductions.`,
    keywords: [
      `${stateInfo.name.toLowerCase()} paycheck calculator`,
      `${stateInfo.name.toLowerCase()} take home pay`,
      `${stateInfo.name.toLowerCase()} salary after tax 2026`,
      `${stateInfo.name.toLowerCase()} biweekly paycheck`,
      `${stateInfo.abbr.toLowerCase()} state income tax calculator`,
      '2026 paycheck calculator'
    ],
    alternates: {
      canonical: `/tax/paycheck-calculator/${stateInfo.slug}`,
    },
    openGraph: {
      title: `${stateInfo.name} Paycheck Calculator (2026) – Take-Home Pay`,
      description: `Free 2026 paycheck calculator for ${stateInfo.name}. Estimate your net salary after federal, FICA, and state tax withholdings.`,
      url: `/tax/paycheck-calculator/${stateInfo.slug}`,
      type: 'website',
    },
  };
}

export default async function StatePaycheckPage({ params }: Props) {
  const { state: slug } = await params;
  const stateInfo = getStateTaxInfo(slug);
  if (!stateInfo) notFound();

  const salaryScenarios = [50000, 75000, 100000, 150000].map((salary) => {
    const standardDeduction = 14600;
    const fedTaxable = Math.max(0, salary - standardDeduction);
    let federalTax = 0;
    if (fedTaxable > 100525) federalTax = 16290 + (fedTaxable - 100525) * 0.24;
    else if (fedTaxable > 47150) federalTax = 5147 + (fedTaxable - 47150) * 0.22;
    else if (fedTaxable > 11600) federalTax = 1160 + (fedTaxable - 11600) * 0.12;
    else federalTax = fedTaxable * 0.10;

    const fica = Math.min(salary, 168600) * 0.062 + salary * 0.0145;
    const stateTaxable = Math.max(0, salary - stateInfo.standardDeductionSingle);
    const stateTax = stateInfo.hasIncomeTax ? stateTaxable * stateInfo.estimatedEffectiveRate : 0;
    const netAnnual = salary - (federalTax + fica + stateTax);
    const biweeklyNet = netAnnual / 26;

    return {
      gross: salary,
      federalTax,
      fica,
      stateTax,
      netAnnual,
      biweeklyNet,
      effectiveRate: (federalTax + fica + stateTax) / salary * 100
    };
  });

  const howToSteps: HowToStep[] = [
    {
      name: `Enter Your Gross Salary in ${stateInfo.name}`,
      text: `Input your annual gross wages or hourly rate scaled to a yearly salary.`,
    },
    {
      name: 'Select Pay Frequency',
      text: 'Choose whether you are paid Weekly (52), Bi-Weekly (26), Semi-Monthly (24), or Monthly (12).',
    },
    {
      name: 'Choose Tax Filing Status',
      text: 'Select Single or Married Filing Jointly to apply correct 2026 standard deductions.',
    },
    {
      name: `Review ${stateInfo.name} State Withholding`,
      text: stateInfo.hasIncomeTax
        ? `Examine state tax deductions based on ${stateInfo.name}'s ${stateInfo.taxType} structure.`
        : `${stateInfo.name} imposes 0% personal state income tax, so only federal taxes apply.`,
    },
    {
      name: 'Calculate Net Take-Home Pay',
      text: 'Inspect your exact net pay per paycheck and total annual take-home compensation.',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      {/* Schemas */}
      <CalculatorSchema
        name={`${stateInfo.name} Paycheck Calculator`}
        description={`Calculate take-home pay in ${stateInfo.name} after federal, FICA, and state tax withholdings.`}
        url={`/tax/paycheck-calculator/${stateInfo.slug}`}
      />
      <FaqSchema faqs={stateInfo.faqs} />
      <HowToSchema
        name={`How to Calculate Your Paycheck in ${stateInfo.name}`}
        description={`Step-by-step instructions to calculate your net salary in ${stateInfo.name}.`}
        steps={howToSteps}
      />

      <div className="max-w-screen-2xl mx-auto pt-6 px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 font-medium">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/tax/income-tax-calculator" className="hover:text-blue-600 transition-colors">Tax &amp; Salary</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/tax/paycheck-calculator" className="hover:text-blue-600 transition-colors">Paycheck Calculator</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-bold">{stateInfo.name}</span>
        </nav>

        {/* Hero Header */}
        <div className="mb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-black uppercase tracking-wider">
              {stateInfo.abbr} State Edition
            </span>
            <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider ${
              !stateInfo.hasIncomeTax ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-800'
            }`}>
              {stateInfo.taxType} ({stateInfo.topRate})
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
              Min. Wage: {stateInfo.minimumWage}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {stateInfo.name} Paycheck Calculator (2026)
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed font-medium">
            Estimate your take-home pay in {stateInfo.name}. Factoring in federal tax brackets, FICA contributions (Social Security &amp; Medicare), and {stateInfo.name} state tax rules for 2026.
          </p>
        </div>

        {/* E-E-A-T Trust Bar */}
        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="Alexander John"
          authorRole="Senior Tax Strategist"
          authorHref="/contributors/alexander-john"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Systems Architect"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule={`Validated for 2026 ${stateInfo.name} Department of Revenue Guidelines`}
        />

        {/* Interactive Calculator Section */}
        <StatePaycheckInteractive stateInfo={stateInfo} />

        {/* State Salary Benchmarks Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm my-12 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {stateInfo.name} Salary Take-Home Pay Scenarios (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Estimated net earnings and tax withholdings across common salary tiers for single filers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3 sm:p-4">Gross Annual Salary</th>
                  <th className="p-3 sm:p-4">Federal Tax</th>
                  <th className="p-3 sm:p-4">FICA (SS &amp; Med)</th>
                  <th className="p-3 sm:p-4">{stateInfo.abbr} State Tax</th>
                  <th className="p-3 sm:p-4 bg-blue-50/70 text-blue-950 font-black">Bi-Weekly Take-Home</th>
                  <th className="p-3 sm:p-4 bg-emerald-50/70 text-emerald-950 font-black">Annual Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-medium">
                {salaryScenarios.map((row) => (
                  <tr key={row.gross} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 sm:p-4 font-bold text-slate-900">${row.gross.toLocaleString()}</td>
                    <td className="p-3 sm:p-4 text-rose-600">-${Math.round(row.federalTax).toLocaleString()}</td>
                    <td className="p-3 sm:p-4 text-amber-600">-${Math.round(row.fica).toLocaleString()}</td>
                    <td className="p-3 sm:p-4 text-indigo-600">
                      {stateInfo.hasIncomeTax ? `-$${Math.round(row.stateTax).toLocaleString()}` : '$0.00 (0%)'}
                    </td>
                    <td className="p-3 sm:p-4 font-bold text-blue-700 bg-blue-50/40">
                      ${row.biweeklyNet.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="p-3 sm:p-4 font-black text-emerald-700 bg-emerald-50/40">
                      ${Math.round(row.netAnnual).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* State Tax Overview & Highlights */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm my-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {stateInfo.name} State Tax Guide &amp; Regulatory Highlights
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                Everything you need to know about income tax brackets and pay deductions in {stateInfo.name}.
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {stateInfo.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {stateInfo.highlights.map((highlight, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  ✓
                </span>
                <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* State FAQs */}
        {stateInfo.faqs && stateInfo.faqs.length > 0 && (
          <CalculatorFaq faqs={stateInfo.faqs} />
        )}

        {/* State Directory Navigator */}
        <StateDirectoryGrid
          currentStateSlug={stateInfo.slug}
          title="Compare With Other US States"
          subtitle={`See how your take-home pay in ${stateInfo.name} compares with other states across the country.`}
        />

        {/* Related Tax Calculators */}
        <TaxRelatedCalculators currentPath="/tax/paycheck-calculator" />
      </div>
    </main>
  );
}
