import React from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, ShieldCheck, UserCheck, HelpCircle } from 'lucide-react';

interface EditorialTrustBarProps {
  lastUpdated?: string;
  authorName?: string;
  authorRole?: string;
  authorHref?: string;
  reviewerName?: string;
  reviewerRole?: string;
  reviewerHref?: string;
  benchmarkRule?: string;
}

export default function EditorialTrustBar({
  lastUpdated = 'November 2026',
  authorName = 'Bilal Ahmed',
  authorRole = 'Lead Technical Architect & Systems Engineer',
  authorHref = '/contributors/bilal-ahmed',
  reviewerName = 'David Chen',
  reviewerRole = 'Credit Risk & Debt Payoff Strategist',
  reviewerHref = '/contributors/david-chen',
  benchmarkRule = 'Validated for 2026 FHFA Conforming Limits & Lending Rules',
}: EditorialTrustBarProps) {
  return (
    <div className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-8 text-xs text-slate-600">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-200/60">
        {/* Verification Status */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px] border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Fact Checked
          </span>
          <span className="hidden sm:inline-block text-slate-300">|</span>
          <span className="flex items-center gap-1 text-slate-500 font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            Updated: <strong className="text-slate-700 font-semibold">{lastUpdated}</strong>
          </span>
        </div>

        {/* Regulatory / Benchmark Tag */}
        <div className="flex items-center gap-1.5 text-slate-500 font-medium text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>{benchmarkRule}</span>
        </div>
      </div>

      {/* Author and Reviewer Credits */}
      <div className="pt-3 flex flex-wrap items-center justify-between gap-4 text-[11px]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-medium">Written by:</span>
            {authorHref ? (
              <Link href={authorHref} className="font-bold text-slate-800 hover:text-blue-600 underline underline-offset-2 transition-colors">
                {authorName}
              </Link>
            ) : (
              <span className="font-bold text-slate-800">{authorName}</span>
            )}
            <span className="text-slate-400">({authorRole})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-medium">Reviewed by:</span>
            {reviewerHref ? (
              <Link href={reviewerHref} className="font-bold text-slate-800 hover:text-blue-600 underline underline-offset-2 transition-colors">
                {reviewerName}
              </Link>
            ) : (
              <span className="font-bold text-slate-800">{reviewerName}</span>
            )}
            <span className="text-slate-400">({reviewerRole})</span>
          </div>
        </div>

        {/* Editorial Standards link */}
        <Link
          href="/contributors"
          className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 hover:underline transition-colors shrink-0"
        >
          Editorial Standards & Audits
          <HelpCircle className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
