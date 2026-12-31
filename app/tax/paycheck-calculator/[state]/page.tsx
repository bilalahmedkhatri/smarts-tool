import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { US_STATES_TAX_DATA, getStateTaxInfo } from '@/lib/data/us-states-tax-2026';
import { estimateStatePaycheck2026, supports2027 } from '@/lib/tax/state-paycheck-2026';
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

  const years = supports2027(slug) ? "2026–2027" : "2026";
  const taxTitlePart = stateInfo.hasIncomeTax
    ? supports2027(slug) ? "State Tax Estimate" : `${stateInfo.topRate} State Tax Estimate`
    : '0% State Income Tax';

  return {
    title: `${stateInfo.name} Paycheck Calculator (${years}) – Take-Home Pay & ${taxTitlePart}`,
    description: `Calculate your take-home pay in ${stateInfo.name} for ${years}. Estimates federal income tax, FICA, ${stateInfo.name} state income tax (${stateInfo.taxType}), and pay frequency deductions.`,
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
      title: `${stateInfo.name} Paycheck Calculator (${years}) – Take-Home Pay`,
      description: `Free ${years} paycheck calculator for ${stateInfo.name}. Estimate your net salary after estimated federal income tax, FICA, and state income tax.`,
      url: `/tax/paycheck-calculator/${stateInfo.slug}`,
      type: 'website',
    },
  };
}

export default async function StatePaycheckPage({ params }: Props) {
  const { state: slug } = await params;
  const stateInfo = getStateTaxInfo(slug);
  if (!stateInfo) notFound();

  const years = supports2027(slug) ? "2026–2027" : "2026";
  const salaryScenarios = [50_000, 75_000, 100_000, 150_000].map((annualSalary) =>
    estimateStatePaycheck2026({ annualSalary, payFrequency: 26, filingStatus: 'single', stateInfo }),
  );

  const officialSources: Record<string, { label: string; url: string }[]> = {
    california: [
      { label: 'California minimum wage', url: 'https://www.dir.ca.gov/dlse/Minimum_Wage.htm' },
      { label: '2027 California wage order', url: 'https://dir.ca.gov/IWC/MW-2027.pdf' },
      { label: 'California SDI contribution rates', url: 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding' },
    ],
    nebraska: [
      { label: '2027 Nebraska estimated tax worksheet', url: 'https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/f_1040n-es.pdf' },
      { label: '2026 Nebraska tax calculation schedule', url: 'https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/2026_tax_calculation_schedule.pdf' },
      { label: '2026 Nebraska income tax booklet', url: 'https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/f_Individual_Income_Tax_Booklet.pdf' },
      { label: 'Nebraska minimum wage schedule', url: 'https://dol.nebraska.gov/webdocs/getfile/1de74298-7be2-43be-afab-0428b079e287' },
    ],
    indiana: [{ label: 'Indiana DOR tax rates', url: 'https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/' }],
    kentucky: [
      { label: 'Kentucky 2027 standard deduction', url: 'https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2027-Standard-Deduction.aspx' },
      { label: 'Kentucky 2027 withholding formula', url: 'https://revenue.ky.gov/Forms/2027%20Withholding%20Comp%20Formula%2042A003%20TCF.pdf' },
      { label: 'Kentucky 2026 standard deduction', url: 'https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2026-Standard-Deduction.aspx' },
      { label: 'Kentucky 2026 tax rate', url: 'https://revenue.ky.gov/Forms/2026%20Withholding%20Formula.pdf' },
    ],
    'north-carolina': [
      { label: 'NC enacted tax schedule (G.S. 105-153.7)', url: 'https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_105/GS_105-153.7.html' },
      { label: 'NC income tax rates', url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules' },
      { label: 'NC standard deduction', url: 'https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions' },
    ],
  };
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
      text: 'Select Single or Married Filing Jointly to apply the selected-year deductions.',
    },
    {
      name: `Review ${stateInfo.name} State Income Tax`,
      text: stateInfo.hasIncomeTax
        ? `Examine state tax deductions for ${stateInfo.name}; actual liabilities may differ.`
        : `${stateInfo.name} imposes 0% personal state income tax, so only federal taxes apply.`,
    },
    {
      name: 'Calculate Net Take-Home Pay',
      text: 'Review your estimated net pay per paycheck and total annual take-home pay.',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      {/* Schemas */}
      <CalculatorSchema
        name={`${stateInfo.name} Paycheck Calculator`}
        description={`Calculate take-home pay in ${stateInfo.name} after estimated federal income tax, FICA, and state income tax.`}
        url={`/tax/paycheck-calculator/${stateInfo.slug}`}
      />
      <FaqSchema faqs={stateInfo.faqs} />
      <HowToSchema
        name={`How to Calculate Your Paycheck in ${stateInfo.name}`}
        description={`Step-by-step instructions to calculate your net salary in ${stateInfo.name}.`}
        steps={howToSteps}
      />

      <div className=" pt-6 px-4 sm:px-6">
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
            <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider ${!stateInfo.hasIncomeTax ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-800'
              }`}>
              {stateInfo.taxType} ({stateInfo.topRate} in 2026)
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
              Min. Wage: {stateInfo.minimumWage}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {stateInfo.name} Paycheck Calculator ({years})
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed font-medium">
            Estimate your take-home pay in {stateInfo.name}. Factoring in federal tax brackets, FICA contributions (Social Security &amp; Medicare), and {stateInfo.name} state tax rules for {years}.
          </p>
        </div>

        {/* E-E-A-T Trust Bar */}
        <EditorialTrustBar
          lastUpdated={['nebraska', 'indiana', 'kentucky', 'north-carolina', 'california'].includes(stateInfo.slug) ? "December 2026" : "November 2026"}
          authorName="Elena Rostova"
          authorRole="Tax Strategy Analyst & CPA Associate"
          authorHref="/contributors/elena-rostova"
          reviewerName="Bilal Ahmed"
          reviewerRole="Lead Technical Architect & Systems Engineer"
          reviewerHref="/contributors/bilal-ahmed"
          benchmarkRule={`${years} annualized planning estimate — not official payroll withholding`}
        />

        {/* Interactive Calculator Section */}
        <StatePaycheckInteractive stateInfo={stateInfo} />
        <p className="mt-4 text-sm text-slate-600">
          Estimates annual taxes for one wage earner using the standard deduction and averages them over your pay periods.
          {stateInfo.slug === 'california' && 'California SDI is excluded from this estimate; actual take-home pay may be lower. '}
          State figures are estimates; local/county taxes, individual credits (except the basic Nebraska resident exemption credit), additional state adjustments and employer-specific withholding are not included. Actual withholding may differ based on Form W-4, other income and benefits.
        </p>

        {/* State Salary Benchmarks Table */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm my-12 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {stateInfo.name} Salary Take-Home Pay Scenarios (2026)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Estimated net earnings and taxes across common salary tiers for single filers.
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
                      ${row.netPerPaycheck.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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

          {officialSources[stateInfo.slug] && (
            <p className="text-sm text-slate-600">Official references: {officialSources[stateInfo.slug].map((source, index) => (
              <span key={source.url}>{index > 0 ? '; ' : ''}<a className="underline text-blue-700" href={source.url}>{source.label}</a></span>
            ))}</p>
          )}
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
