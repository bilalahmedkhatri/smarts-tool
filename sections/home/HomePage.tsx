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
      { href: '/investing/compound-interest-calculator', label: 'Compound Interest' },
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
            Free, professional-grade financial calculators designed to help you plan, save, and grow your wealth with reliable, benchmarked accuracy.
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

      {/* Featured Financial Guides Section */}
      <section className="container mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              Editorial &amp; Research
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Featured Financial Guides</h2>
            <p className="text-slate-500 text-sm mt-1">Deep-dive strategies and benchmark formulas written by our financial research team.</p>
          </div>
          <Link
            href="/en/blog"
            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 transition-colors"
          >
            Explore All Guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link
            href="/en/blog/mortgage-calculator-estimate-your-monthly-home-payments"
            className="group bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 font-bold uppercase tracking-wider text-[10px]">
                  Mortgage &amp; Lending
                </span>
                <span>8 min read</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                How to Calculate Mortgage Payments: Formulas, Escrow &amp; 2026 Benchmarks
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                Learn the exact mathematics behind monthly PITI payments. Compare 15 vs 30-year amortization, manual calculation formulas, and escrow estimation models.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Read Full Guide</span>
              <ArrowRight className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/en/blog/how-much-house-can-i-afford-free-mortgage-affordability-calculator"
            className="group bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold uppercase tracking-wider text-[10px]">
                  Home Affordability
                </span>
                <span>6 min read</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                How Much House Can I Afford? Free Mortgage Affordability Guide
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                Calculate realistic home buying power using the 28/36 DTI rule, down payment tiers, property taxes, and 2026 mortgage rate scenarios.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Read Full Guide</span>
              <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/loans/refinance-calculator"
            className="group bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-blue-300 font-bold uppercase tracking-wider text-[10px]">
                  Interactive Analysis
                </span>
                <span>Calculator &bull; 2 min</span>
              </div>
              <h3 className="text-xl font-black text-white group-hover:text-blue-300 transition-colors">
                Refinance Break-Even Timeline &amp; Closing Cost Payoff
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Determine the exact month when your net interest savings surpass upfront closing costs—evaluating whether re-amortizing over a new 30-year term adds lifetime interest despite a lower monthly payment.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-slate-400">
              <span>Launch Calculator</span>
              <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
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
                If you&apos;ve been watching the housing market lately, you know that mortgage rates are finally starting to show some mercy. But here&apos;s the thing—just because rates are down doesn&apos;t always mean you should run straight to the bank.
              </p>
              <p>
                You&apos;ve got to look at your <Link href="/loans/refinance-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">refinance break-even</Link> point. Beyond simple monthly payment reductions, calculate true net interest savings over an equivalent remaining loan term so you don&apos;t inadvertently increase total borrowing costs by resetting your amortization clock back to 360 months. We also suggest checking your <Link href="/loans/debt-to-income-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">debt-to-income (DTI) ratio</Link> and running our <Link href="/loans/home-loan-approval-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">home loan approval calculator</Link> before applying. Our <Link href="/loans/mortgage-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">mortgage payment calculator</Link> (alongside dedicated <Link href="/loans/fha-loan-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">FHA loan</Link>, <Link href="/loans/va-loan-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">VA loan</Link>, and <Link href="/loans/usda-loan-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">USDA loan</Link> calculators) helps you compare programs in seconds.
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
                Whether it&apos;s changes to itemization or new deduction floors, it&apos;s a smart move to run your numbers through our <Link href="/tax/paycheck-calculator" className="font-bold text-emerald-600 hover:text-emerald-800 underline underline-offset-2 transition-colors">biweekly paycheck calculator</Link>. Don&apos;t wait until April to realize you&apos;ve been under-withholding. It&apos;s way easier to adjust your W-4 now than to write a massive check to the IRS later. If you&apos;re trading, don&apos;t forget to use a <Link href="/tax/capital-gains-tax-calculator" className="font-bold text-emerald-600 hover:text-emerald-800 underline underline-offset-2 transition-colors">crypto capital gains tax calculator</Link> for your portfolio.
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
                Managing high-interest debt is like swimming upstream. If you&apos;re carrying a balance, using a <Link href="/credit/balance-transfer-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">balance transfer calculator</Link> can model your net savings after accounting for the standard 3% to 5% upfront transfer fee, ensuring the balance is eliminated before the 0% APR promotional window closes and reverts to higher variable rates.
              </p>
              <p>
                And don&apos;t overlook your score. A <Link href="/credit/credit-utilization-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">credit utilization calculator</Link> is essential for keeping your borrowing costs low, while a <Link href="/loans/personal-loan-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">fixed-rate personal loan calculator</Link> helps compare predictable installment payoffs against revolving cards. For those looking at vehicle financing, understanding the cost difference between an <Link href="/loans/611-credit-score-auto-loan-calculator" className="font-bold text-rose-600 hover:text-rose-800 underline underline-offset-2 transition-colors">auto loan with a 611 credit score</Link> vs prime rates can save you thousands over the life of the loan.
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
                The FIRE movement (Financial Independence, Retire Early) isn&apos;t just a trend—it&apos;s a math problem. To get there, you need a solid <Link href="/investing/retirement-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">FIRE retirement calculator</Link> strategy that factors in aggressive savings and time.
              </p>
              <p>
                The secret weapon for many is the <Link href="/investing/dividend-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">dividend reinvestment (DRIP) calculator</Link>, which turns small payouts into a compounding snowball. In taxable accounts, remember that reinvested dividends face annual federal and state tax drag; pairing your strategy with a <Link href="/investing/roth-ira-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">Roth IRA calculator</Link> or 401(k) shields that compounding inside a truly tax-free vehicle. You can also weigh early benefit claiming against investing with our <Link href="/investing/retirement-opportunity-cost-calculator" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">retirement opportunity cost calculator</Link>, or explore our <Link href="/loans/student-loan-forgiveness" className="font-bold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors">student loan forgiveness and repayment calculator</Link> to model IBR plans, PSLF, and the 2026 taxability rules on discharged debt.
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
            Success in today&apos;s economy demands clarity and verified math. Whether you are calculating a <Link href="/loans/refinance-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">refinance break-even</Link> point as rates fluctuate, using our <Link href="/tax/paycheck-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">take-home pay calculator</Link> to adjust for new tax brackets, or planning long-term investments, E-Sahulat gives you reliable numbers.
          </p>
          <p>
            Our tools simplify complex financial algorithms into actionable insights. Explore detailed <Link href="/loans/mortgage-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">loan amortization schedules</Link>, estimate borrowing power with our <Link href="/loans/home-equity-loan-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">home equity loan calculator</Link> and <Link href="/loans/home-improvement-loan-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">home improvement loan estimator</Link>, project <Link href="/investing/compound-interest-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">stock returns</Link> with inflation adjustment, and optimize your wealth with our <Link href="/investing/dividend-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">dividend reinvestment</Link> and <Link href="/investing/401k-calculator" className="font-bold text-blue-600 hover:text-blue-800 underline underline-offset-2 transition-colors">401(k) contribution</Link> planners.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-blue-50 rounded-3xl">
              <h4 className="font-black text-blue-900 mb-4">Benchmarked Accuracy</h4>
              <p className="text-sm text-blue-800 leading-relaxed">Our calculation logic is routinely audited and benchmarked against federal tax brackets, amortization models, and statutory interest rate conventions.</p>
            </div>
            <div className="p-8 bg-indigo-50 rounded-3xl">
              <h4 className="font-black text-indigo-900 mb-4">Transparent Mathematical Modeling</h4>
              <p className="text-sm text-indigo-800 leading-relaxed">We believe in complete transparency. Our tools use standard banking formulas to estimate <strong>mortgage payments</strong>, assess <strong>50/30/20 budgets</strong>, and project interest without hidden assumptions.</p>
            </div>
          </div>
        </div>

        {/* Educational Disclaimer */}
        <div className="p-6 bg-slate-100 rounded-2xl border border-slate-200 text-xs text-slate-500 leading-relaxed">
          <p className="font-bold text-slate-700 mb-1">Editorial & Calculation Disclosure:</p>
          <p>
            E-Sahulat by E-Sahulat provides financial calculators and educational guides for personal evaluation and decision-support purposes only. Calculations are estimates derived from user inputs and standard financial formulas. They do not constitute formal lending, tax, investment, or legal advice. Actual terms, APRs, and tax liabilities depend on individual lender underwriting, credit scores, and applicable local regulations.
          </p>
        </div>
      </section>
    </div>
  );
}
