import React from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight, ShieldCheck, Car, Home } from 'lucide-react';

interface AutoLoanGuideCalloutProps {
  currentCategory?: 'auto' | 'home';
}

export default function AutoLoanGuideCallout({ currentCategory = 'auto' }: AutoLoanGuideCalloutProps) {
  return (
    <section aria-labelledby="companion-guides-title" className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h2 id="companion-guides-title" className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Featured Financial &amp; Loan Guides
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            In-depth underwriting rules, credit strategies, and expert calculations verified for 2026.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Guide 1: Car Loan After Bankruptcy & 500 Credit Score */}
        <div className="flex flex-col justify-between p-5 rounded-2xl bg-slate-50/70 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5" /> Credit &amp; Bankruptcy
              </span>
              <span className="text-xs text-slate-400">7 min read</span>
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
              Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score?
            </h3>
            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              Explore 2026 Chapter 7 &amp; 13 rules, soft credit pull pre-approvals without credit score damage, and qualifying with a repo or salvage title.
            </p>
          </div>
          <Link
            href="/en/blog/can-i-get-a-car-loan-after-bankruptcy"
            className="mt-4 pt-3 border-t border-slate-200/60 inline-flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700"
          >
            Read Complete Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Guide 2: Trading In a Car With a Loan */}
        <div className="flex flex-col justify-between p-5 rounded-2xl bg-slate-50/70 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Negative Equity &amp; Trade-In
              </span>
              <span className="text-xs text-slate-400">8 min read</span>
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
              Can I Trade in a Car With a Loan? Negative Equity, Transfers &amp; Cosigners
            </h3>
            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              Step-by-step mechanics for trading in an underwater car, removing cosigners, refinancing schedules, and 96-month loan hazards.
            </p>
          </div>
          <Link
            href="/en/blog/can-i-trade-in-a-car-with-a-loan"
            className="mt-4 pt-3 border-t border-slate-200/60 inline-flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700"
          >
            Read Complete Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Guide 3: Home Loan Pre-Approval & Underwriting */}
        <div className="flex flex-col justify-between p-5 rounded-2xl bg-slate-50/70 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all group">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100 flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5" /> Mortgage Approval
              </span>
              <span className="text-xs text-slate-400">6 min read</span>
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
              How to Get Pre-Approved for a Home Loan: Underwriter Timeline
            </h3>
            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              Discover DTI limits, credit tiers, documentation checklists, and exactly what happens after receiving conditional loan approval.
            </p>
          </div>
          <Link
            href="/en/blog/how-to-get-pre-approved-for-a-home-loan"
            className="mt-4 pt-3 border-t border-slate-200/60 inline-flex items-center justify-between text-xs font-semibold text-blue-600 group-hover:text-blue-700"
          >
            Read Complete Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
