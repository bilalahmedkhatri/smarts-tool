import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FileText,
  CheckCircle2,
  XCircle,
  Sparkles,
  Send,
  HelpCircle,
  TrendingUp,
  ShieldCheck,
  Calculator,
  ArrowRight,
  BookOpen,
  Award,
  Mail,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Write for Us – Finance Guest Post & Contributor Guidelines 2026 | SmartTools',
  description: 'Contribute high-quality financial analysis, mortgage breakdowns, tax guides, loan comparison research, and investment strategies to SmartTools. Review our E-E-A-T editorial standards and submission process.',
  keywords: [
    'write for us finance',
    'finance guest post',
    'personal finance write for us',
    'submit guest post personal finance',
    'finance write for us guest post',
    'financial calculator guest post',
    'fintech write for us',
    'contribute finance article',
    'finance blog accepting guest posts',
    'finance guest contributor guidelines',
    'mortgage calculator guest post',
    'tax guide guest post 2026',
    'investing guest post',
    'credit debt reduction guest writer',
    'student loan refinance guest post',
    'auto loan guest post',
    'personal finance editorial pitch',
    'guest author financial review',
    'become a financial contributor',
  ],
  alternates: {
    canonical: '/write-for-us',
  },
  openGraph: {
    title: 'Write for Us – Finance Guest Post & Contributor Guidelines | SmartTools',
    description: 'Pitch financial articles, calculator case studies, and wealth guides. Review our editorial submission process.',
    url: '/write-for-us',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Write for Us – Finance Guest Post Guidelines | SmartTools',
    description: 'Pitch financial articles, calculator case studies, and wealth guides to SmartTools.',
  },
};

export default function WriteForUsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://www.e-sahulat.com/write-for-us',
        name: 'Write for Us – SmartTools Guest Contributor Program',
        description: 'Editorial guidelines, contributor standards, and pitch submission process for SmartTools financial calculation platform.',
        url: 'https://www.e-sahulat.com/write-for-us',
        mainEntity: {
          '@type': 'Organization',
          name: 'SmartTools',
          url: 'https://www.e-sahulat.com',
          publishingPrinciples: 'https://www.e-sahulat.com/write-for-us',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Does SmartTools accept guest posts on personal finance and calculators?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. SmartTools actively accepts high-quality guest posts, financial case studies, and calculation guides from verified practitioners, CPAs, CFPs, and financial software engineers.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the word count and editorial requirements for guest contributions?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Submissions must range between 600 and 1,500 words, include worked mathematical formulas or numerical examples, link to credible primary sources (IRS, Federal Reserve, CFPB), and be 100% original human-written content.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I include a backlink to my website or financial software?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Commercial links to your personal software, consultancy, or website are featured in your verified Author Bio section alongside your professional credentials. Within the article body, we allow only non-promotional educational citations to authoritative primary sources (IRS, Federal Reserve, CFPB, BLS).',
            },
          },
          {
            '@type': 'Question',
            name: 'Do guest contributors receive a dedicated author profile page?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Every verified guest writer receives a dedicated profile page in our Editorial Contributor Directory with author bio, credentials, links, and audited financial tools.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long does the editorial pitch review process take?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our editorial board reviews pitches within 3 to 5 business days. Once approved, final drafts are typically reviewed and published within 7 business days.',
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4 sm:px-6 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100">
          <Sparkles className="w-4 h-4 text-blue-600" />
          Guest Contributor &amp; Author Program
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Write for <span className="text-blue-600">SmartTools</span>
        </h1>
        <p className="text-slate-600 text-lg sm:text-xl leading-relaxed font-medium">
          Join our verified network of financial planners, quantitative analysts, and fintech engineers. We welcome data-backed guides, case studies, and calculation breakdowns.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a
            href="mailto:editorial@e-sahulat.com?subject=Guest%20Contribution%20Pitch%20%E2%80%93%20SmartTools"
            className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Submit Your Pitch
          </a>
          <Link
            href="/contributors"
            className="px-8 py-4 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-2xl font-black text-sm uppercase tracking-wider transition-all active:scale-95 flex items-center gap-2"
          >
            Meet Our Contributors
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* What You Gain (Value Proposition) */}
      <section aria-labelledby="benefits-title" className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center font-black">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h2 id="benefits-title" className="text-xl font-black text-slate-900">High-Intent Readership</h2>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Reach consumers actively calculating <Link href="/loans/mortgage-calculator" className="text-blue-600 font-bold hover:underline">mortgage payments</Link>, comparing <Link href="/tax/income-tax-calculator" className="text-blue-600 font-bold hover:underline">income tax brackets</Link>, and planning debt relief.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-black">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">E-E-A-T Author Profile</h3>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Get your own verified author profile page with credentials, social links, and your verified financial modeling methodology &amp; calculation framework featured in our <Link href="/contributors" className="text-blue-600 font-bold hover:underline">Editorial Contributor Directory</Link>.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-slate-200/90 shadow-sm space-y-3">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-black">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-slate-900">Permanent Syndication</h3>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Published guides remain permanently canonicalized, indexed in our XML sitemap, and referenced across related financial calculation engines.
          </p>
        </div>
      </section>

      {/* Target Content Categories (Existing & New Keywords) */}
      <section aria-labelledby="topics-title" className="bg-slate-50/70 p-8 sm:p-12 rounded-[40px] border border-slate-200/80 space-y-8">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 block mb-1">
            Topical Coverage
          </span>
          <h2 id="topics-title" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Topics We Welcome for Guest Submissions
          </h2>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl">
            We prioritize educational guides that combine mathematical clarity with practical scenarios. Every submission must tie into real calculations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Mortgages, Home Equity &amp; Refinancing
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Articles examining 15-year vs 30-year amortization, <Link href="/loans/refinance-calculator" className="text-blue-600 underline font-semibold">refinance break-even math</Link>, closing fee audits, and <Link href="/loans/debt-to-income-calculator" className="text-blue-600 underline font-semibold">debt-to-income (DTI) qualification thresholds</Link>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Tax Strategies &amp; Payroll Withholding
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Guides explaining 2026 federal tax brackets, <Link href="/tax/paycheck-calculator" className="text-emerald-600 underline font-semibold">biweekly paycheck withholding</Link>, <Link href="/tax/capital-gains-tax-calculator" className="text-emerald-600 underline font-semibold">capital gains tax on crypto and stocks</Link>, and W-4 adjustment tactics.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Debt Reduction &amp; Credit Score Optimization
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Actionable payoff strategies using the <Link href="/credit/credit-card-payoff-calculator" className="text-rose-600 underline font-semibold">avalanche vs snowball method</Link>, evaluating <Link href="/credit/balance-transfer-calculator" className="text-rose-600 underline font-semibold">0% APR balance transfer fees</Link>, and <Link href="/credit/credit-utilization-calculator" className="text-rose-600 underline font-semibold">credit utilization scoring mechanics</Link>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-violet-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Wealth Building, FIRE &amp; Retirement Growth
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              In-depth research on <Link href="/investing/compound-interest-calculator" className="text-violet-600 underline font-semibold">compound interest acceleration</Link>, maximizing <Link href="/investing/401k-calculator" className="text-violet-600 underline font-semibold">401(k) employer matching</Link>, <Link href="/investing/roth-ira-calculator" className="text-violet-600 underline font-semibold">Roth IRA growth</Link>, and <Link href="/investing/dividend-calculator" className="text-violet-600 underline font-semibold">dividend reinvestment (DRIP)</Link>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Student Loans, Education Debt &amp; Forgiveness
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Deep dives comparing statutory federal repayment frameworks (such as Income-Based Repayment [IBR] and Standard 10-Year Amortization), evaluating 2026 tax implications on forgiven balances following the ARPA sunset, estimating <Link href="/loans/student-loan-forgiveness" className="text-amber-600 underline font-semibold">public student loan forgiveness</Link>, evaluating private <Link href="/loans/student-loan-refinance" className="text-amber-600 underline font-semibold">student loan refinance interest savings</Link>, and standard <Link href="/loans/student-loan-calculator" className="text-amber-600 underline font-semibold">student loan payoff schedules</Link>.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sky-600 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              Auto Financing, Credit Tiers &amp; Loan Comparison
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Comparative guides on vehicle depreciation, evaluating trade-ins with our <Link href="/loans/auto-loan-calculator" className="text-sky-600 underline font-semibold">auto loan calculator</Link>, navigating subprime rates using the <Link href="/loans/611-credit-score-auto-loan-calculator" className="text-sky-600 underline font-semibold">611 credit score auto loan calculator</Link>, and multi-term <Link href="/loans/loan-comparison" className="text-sky-600 underline font-semibold">side-by-side loan comparison</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Standards (Do's and Don'ts) */}
      <section aria-labelledby="standards-title" className="space-y-8">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 block mb-1">
            Quality Requirements
          </span>
          <h2 id="standards-title" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Our E-E-A-T Editorial Guidelines
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            To preserve user trust and search engine authority, all submissions undergo strict editorial review.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Do's */}
          <div className="bg-emerald-50/50 p-8 rounded-3xl border border-emerald-100 space-y-4">
            <h3 className="text-lg font-black text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              What We Look For:
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0" />
                <span><strong>Comprehensive Depth:</strong> 600 to 1,500 words with thorough analysis, clear mathematical formulas, and step-by-step guidance.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0" />
                <span><strong>Original Math &amp; Scenarios:</strong> Worked numeric examples showing realistic numbers (e.g., $450k mortgage, 6.8% rate, 20-year timeline).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0" />
                <span><strong>Author Bio &amp; Credentials:</strong> A complete author bio with verifiable professional experience (CPA, CFP, CFA, or software engineer).</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0" />
                <span><strong>Accredited Citations:</strong> Links to official sources (IRS.gov, Federal Reserve, Consumer Financial Protection Bureau, BLS).</span>
              </li>
            </ul>
          </div>

          {/* Don'ts */}
          <div className="bg-rose-50/50 p-8 rounded-3xl border border-rose-100 space-y-4">
            <h3 className="text-lg font-black text-rose-900 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-600" />
              What We Reject Immediately:
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-rose-950 font-medium leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 shrink-0" />
                <span><strong>AI-Generated Slop:</strong> Unedited ChatGPT/LLM output with generic fluff, repetitive prose, or fabricated math.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 shrink-0" />
                <span><strong>Link-Farming &amp; Spam:</strong> Submissions created solely to dump irrelevant commercial backlinks to gambling, essay writing, or crypto casinos.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 shrink-0" />
                <span><strong>Plagiarized Content:</strong> Any article previously published elsewhere or containing scraped paragraphs from competitors.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 shrink-0" />
                <span><strong>Outdated Financial Rules:</strong> Claims based on repealed tax legislation or incorrect conforming loan caps.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Submission Process */}
      <section aria-labelledby="process-title" className="space-y-8">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-blue-600 block mb-1">
            How It Works
          </span>
          <h2 id="process-title" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            The 4-Step Pitch &amp; Publication Flow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
              01
            </span>
            <h3 className="font-bold text-slate-900 text-base">Send Topic Pitch</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Email 2–3 suggested headlines, an outline, and links to your previous financial writing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
              02
            </span>
            <h3 className="font-bold text-slate-900 text-base">Editorial Approval</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our review board replies within 3–5 business days with feedback or a green light.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
              03
            </span>
            <h3 className="font-bold text-slate-900 text-base">Draft &amp; Verification</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Submit your completed draft with calculations verified against our tools and official sources.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
              04
            </span>
            <h3 className="font-bold text-slate-900 text-base">Live Profile &amp; Post</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your article goes live in our blog, and your verified contributor profile is published.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Section for AEO & Search Intent */}
      <section aria-labelledby="faq-title" className="space-y-8 bg-slate-50/70 p-8 sm:p-12 rounded-[40px] border border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-blue-100">
            <HelpCircle className="w-3.5 h-3.5" />
            Guest Contributor Q&amp;A
          </div>
          <h2 id="faq-title" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions About Writing for Us
          </h2>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Everything you need to know about our personal finance guest post guidelines, submission criteria, and author verification.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Does SmartTools accept guest posts on personal finance and calculators?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Yes. SmartTools is actively accepting guest contributions from financial analysts, CPAs, CFP professionals, tax consultants, and fintech developers. We prioritize data-driven guides that explain real financial math and practical calculation scenarios.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              What are the word count and formatting requirements?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Articles should be between 600 and 1,500 words with structured H2 and H3 headings, bullet points, and worked numerical examples. We do not accept short, generic summaries or unedited AI-generated content.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Can I include a backlink to my website or financial software?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Commercial links to your personal software, consultancy, or website are featured in your verified Author Bio section alongside your professional credentials. Within the article body, we allow only non-promotional educational citations to authoritative primary sources (e.g., IRS.gov, Federal Reserve, CFPB, BLS) or open financial datasets.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Will I get a permanent author profile in your directory?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Yes. Every verified contributor gets a dedicated profile page in our <Link href="/contributors" className="text-blue-600 font-bold hover:underline">Editorial Contributor Directory</Link> showcasing your biography, credentials, published guides, and audited tools.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              How long does the review and publication process take?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pitches are reviewed within 3 to 5 business days. Once a draft is submitted, our editorial review board verifies mathematical formulas, checks citations, and publishes the piece within 7 business days.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Pitch Box */}
      <section className="bg-white rounded-[36px] border border-slate-200/90 shadow-xl p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl mx-auto flex items-center justify-center">
          <Mail className="w-8 h-8" />
        </div>
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Ready to Submit Your Pitch?
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Send your outline, target keywords, and author credentials directly to our editorial desk.
          </p>
        </div>
        <div className="inline-block p-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm sm:text-base font-bold text-blue-600 select-all">
          editorial@e-sahulat.com
        </div>
        <div>
          <a
            href="mailto:editorial@e-sahulat.com?subject=Guest%20Contribution%20Pitch%20%E2%80%93%20SmartTools"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-blue-200/50 active:scale-95"
          >
            <Send className="w-4 h-4" />
            Email Editorial Desk
          </a>
        </div>
      </section>
    </div>
  );
}
