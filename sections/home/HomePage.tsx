"use client";

import React from 'react';
import Link from 'next/link';
import {
  Home,
  Car,
  GraduationCap,
  CreditCard,
  Calculator,
  TrendingUp,
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  BookOpen,
  PieChart,
  Target
} from 'lucide-react';

const CATEGORIES = [
  {
    title: 'Mortgage & Home Loans',
    icon: <Home className="w-6 h-6 text-blue-600" />,
    description: 'Plan your home purchase with precision.',
    links: [
      { href: '/loans/mortgage-calculator', label: 'Mortgage Calculator' },
      { href: '/loans/refinance-calculator', label: 'Refinance Calculator' },
      { href: '/loans/debt-to-income-calculator', label: 'Debt-to-Income Ratio' },
    ]
  },
  {
    title: 'Personal & Auto Loans',
    icon: <Car className="w-6 h-6 text-indigo-600" />,
    description: 'Compare financing options for your next big move.',
    links: [
      { href: '/loans/auto-loan-calculator', label: 'Auto Loan Calculator' },
      { href: '/loans/personal-loan-calculator', label: 'Personal Loan' },
      { href: '/loans/611-credit-score-auto-loan-calculator', label: '611 Credit Score Auto' },
      { href: '/loans/loan-comparison', label: 'Loan Comparison Tool' },
    ]
  },
  {
    title: 'Student Loans',
    icon: <GraduationCap className="w-6 h-6 text-emerald-600" />,
    description: 'Manage education debt and explore forgiveness.',
    links: [
      { href: '/loans/student-loan-calculator', label: 'Student Loan Calculator' },
      { href: '/loans/student-loan-forgiveness', label: 'Forgiveness Estimator' },
      { href: '/loans/student-loan-refinance', label: 'Student Refinance' },
    ]
  },
  {
    title: 'Credit & Debt',
    icon: <CreditCard className="w-6 h-6 text-rose-600" />,
    description: 'Optimize your credit score and payoff strategies.',
    links: [
      { href: '/credit/credit-card-payoff-calculator', label: 'Card Payoff' },
      { href: '/credit/balance-transfer-calculator', label: 'Balance Transfer' },
      { href: '/credit/credit-utilization-calculator', label: 'Credit Utilization' },
      { href: '/credit/credit-score-loan-calculator', label: 'Credit Score Impact' },
    ]
  },
  {
    title: 'Tax & Salary',
    icon: <Calculator className="w-6 h-6 text-amber-600" />,
    description: 'Project your take-home pay and tax liability.',
    links: [
      { href: '/tax/income-tax-calculator', label: 'Income Tax Estimator' },
      { href: '/tax/paycheck-calculator', label: 'Paycheck Calculator' },
      { href: '/tax/capital-gains-tax-calculator', label: 'Capital Gains Tax' },
    ]
  },
  {
    title: 'Investing & Retirement',
    icon: <TrendingUp className="w-6 h-6 text-violet-600" />,
    description: 'Build your future wealth with data.',
    links: [
      { href: '/investing/retirement-calculator', label: 'Retirement Planner' },
      { href: '/investing/401k-calculator', label: '401(k) Growth' },
      { href: '/investing/compound-interest-calculator', label: 'Interest' },
      { href: '/investing/dividend-calculator', label: 'Dividend Reinvestment' },
    ]
  }
];

export default function HomePage() {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest animate-bounce">
            <Zap className="w-3.5 h-3.5" />
            Updated for 2026 Tax Rules
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight">
            Financial Decisions Made <span className="text-blue-600">Smarter.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Free, professional-grade financial calculators designed to help you plan, save, and grow your wealth with 100% precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/loans/mortgage-calculator"
              className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-2"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/en/blog"
              className="px-8 py-4 bg-white text-slate-600 border border-slate-200 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
            >
              Read Guides
            </Link>
          </div>
        </div>
      </section>

      {/* Main Categories Grid */}
      <section className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Our Calculation Engines</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500 group"
            >
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition-colors">
                {cat.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">{cat.title}</h3>
              <p className="text-sm text-slate-500 font-medium mb-8 leading-relaxed">
                {cat.description}
              </p>
              <ul className="space-y-4">
                {cat.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-600 hover:bg-blue-600 hover:text-white transition-all duration-300"
                    >
                      {link.label}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Expert Insights Articles Section */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Article 1 */}
          <article className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:border-blue-200 transition-colors group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Market Insight</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">Navigating the 2026 Mortgage Market: Refinancing and Monthly Costs</h3>
            <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed space-y-4">
              <p>
                If you've been watching the housing market lately, you know that mortgage rates are finally starting to show some mercy. But here's the thing-just because rates are down doesn't always mean you should run straight to the bank.
              </p>
              <p>
                You've got to look at your <Link href="/loans/refinance-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">refinance break-even</Link> point. Basically, how long will it take for those monthly savings to actually cover your closing costs? We also suggest checking your <Link href="/loans/debt-to-income-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">debt to income calculator for mortgage</Link> eligibility before applying. Our <Link href="/loans/mortgage-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">mortgage payment calculator</Link> helps you do the math in seconds so you don't end up losing money just to get a lower &quot;number&quot; on your statement.
              </p>
            </div>
          </article>

          {/* Article 2 */}
          <article className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:border-emerald-200 transition-colors group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-600 rounded-lg text-white">
                <PieChart className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Tax Strategy</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-emerald-600 transition-colors">Cracking the Code on Your 2026 Take-Home Pay</h3>
            <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed space-y-4">
              <p>
                Every year, the tax code shifts just enough to keep us on our toes. With the latest <strong>2026 tax rules</strong> hitting the books, your take-home pay might look a little different than last year.
              </p>
              <p>
                Whether it's changes to itemization or new deduction floors, it's a smart move to run your numbers through a <Link href="/tax/paycheck-calculator" className="font-bold text-emerald-600 hover:text-emerald-800 underline underline-offset-2 transition-colors">paycheck calculator biweekly 2026</Link>. Don't wait until April to realize you've been under-withholding. It's way easier to adjust your W-4 now than to write a massive check to the IRS later. If you're trading, don't forget to use a <Link href="/tax/capital-gains-tax-calculator" className="font-bold text-emerald-600 hover:text-emerald-800 underline underline-offset-2 transition-colors">capital gains tax calculator crypto 2026</Link> for your portfolio.
              </p>
            </div>
          </article>

          {/* Article 3 */}
          <article className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:border-rose-200 transition-colors group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-rose-600 rounded-lg text-white">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Debt Management</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-rose-600 transition-colors">Smart Debt Moves: From Balance Transfers to Credit Utilization</h3>
            <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed space-y-4">
              <p>
                Managing high-interest debt is like swimming upstream. If you're carrying a balance, using a <Link href="/credit/balance-transfer-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">balance transfer calculator 0 APR</Link> can show you exactly how much interest you could wipe out by moving your debt to a promotional card.
              </p>
              <p>
                And don't overlook your score. A <Link href="/credit/credit-utilization-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">credit utilization calculator for score</Link> tracking is essential for keeping your borrowing costs low. For those looking at bigger purchases, understanding the impact of a <Link href="/loans/611-credit-score-auto-loan-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">611 credit score auto loan</Link> vs a prime rate can save you thousands over the life of the loan.
              </p>
            </div>
          </article>

          {/* Article 4 */}
          <article className="bg-slate-50 p-10 rounded-[40px] border border-slate-100 hover:border-violet-200 transition-colors group">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-violet-600 rounded-lg text-white">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">Wealth Building</span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-violet-600 transition-colors">Chasing FIRE? It’s All About the Math and the Reinvestment</h3>
            <div className="prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed space-y-4">
              <p>
                The FIRE movement (Financial Independence, Retire Early) isn&apos;t just a trend-it&apos;s a math problem. To get there, you need a solid <Link href="/investing/retirement-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">FIRE calculator</Link> strategy that factors in aggressive savings and time.
              </p>
              <p>
                The secret weapon for many is the <Link href="/investing/dividend-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">dividend reinvestment calculator DRIP</Link>, which turns small payouts into a snowball of wealth. When you combine that with a <Link href="/investing/roth-ira-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">roth ira calculator with monthly contributions</Link>, you&apos;re building a tax-free future. Also, don&apos;t forget the <Link href="/loans/student-loan-forgiveness" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">SAVE plan calculator student loans</Link> for optimizing your education debt while you invest.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="max-w-4xl mx-auto space-y-12">
        <div className="prose prose-slate prose-lg max-w-none">
          <h2 className="text-4xl font-black text-slate-900 mb-8">Advanced Financial Suite for 2026</h2>
          <p>
            Success in today&apos;s economy demands precision. Whether you are calculating a <Link href="/loans/refinance-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">refinance break-even</Link> point as rates drop, using our <Link href="/tax/income-tax-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">2026 take home pay calculator</Link> to adjust for new tax rules, or building a <Link href="/investing/retirement-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">FIRE calculator</Link> strategy, SmartTools is built for the current market.
          </p>
          <p>
            Our tools simplify complex data into actionable insights. Explore detailed <Link href="/loans/mortgage-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">loan amortization schedules</Link>, project <Link href="/investing/compound-interest-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">stock returns</Link> with inflation adjustment, and optimize your wealth with our <Link href="/investing/dividend-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">dividend yield</Link> and <Link href="/investing/401k-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">401(k) contribution</Link> planners.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-blue-50 rounded-3xl">
              <h4 className="font-black text-blue-900 mb-4">Institutional Precision</h4>
              <p className="text-sm text-blue-800 leading-relaxed">Our algorithms are updated weekly to reflect current federal tax laws, market interest rates, and loan forgiveness policies.</p>
            </div>
            <div className="p-8 bg-indigo-50 rounded-3xl">
              <h4 className="font-black text-indigo-900 mb-4">Professional Accuracy, Total Transparency</h4>
              <p className="text-sm text-indigo-800 leading-relaxed">We're committed to keeping high-level financial tools accessible. Our platform uses institutional-grade formulas to help you track your <strong>50/30/20 budget</strong>, estimate <strong>mortgage payments</strong>, and plan for the future with data you can trust.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
