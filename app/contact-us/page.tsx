import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Mail,
  ShieldCheck,
  Clock,
  Calculator,
  BookOpen,
  Users,
  ArrowRight,
  CheckCircle2,
  FileEdit,
} from 'lucide-react';
import { verifiedContact } from '@/lib/site-contact';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact SmartTools by E-Sahulat for calculator accuracy feedback, bug reports, editorial contributor pitches, or partnership inquiries.',
  alternates: { canonical: '/contact-us' },
  openGraph: {
    title: 'Contact Us | SmartTools',
    description:
      'Reach the SmartTools editorial and engineering team for calculator feedback, corrections, and contributor inquiries.',
    url: '/contact-us',
    type: 'website',
  },
};

export default function ContactPage() {
  if (!verifiedContact) notFound();

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact SmartTools by E-Sahulat',
    description:
      'Direct contact channels for calculator support, accuracy feedback, and editorial contributor pitches.',
    url: 'https://www.e-sahulat.com/contact-us',
    mainEntity: {
      '@type': 'Organization',
      name: 'SmartTools by E-Sahulat',
      url: 'https://www.e-sahulat.com',
      email: verifiedContact.label,
    },
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white rounded-[32px] p-8 sm:p-14 overflow-hidden shadow-xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-blue-300 text-xs font-black uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            Direct Editorial &amp; Engineering Desk
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Contact SmartTools
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            Have a question about a financial formula, spotted a calculation edge case, or want to submit a guest guide? Reach our editorial and technical review team directly.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={verifiedContact.href}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-2xl transition-all shadow-lg shadow-blue-900/40"
            >
              <Mail className="w-4 h-4" />
              Email {verifiedContact.label}
            </a>
            <Link
              href="/write-for-us"
              className="inline-flex items-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white font-bold text-sm rounded-2xl border border-white/15 transition-all"
            >
              Contributor Guidelines
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-black text-slate-900">Editorial &amp; Support Email</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            For calculator feedback, statutory rate updates, or general inquiries, email our desk directly.
          </p>
          <div className="pt-1">
            <a
              href={verifiedContact.href}
              className="text-sm font-bold text-blue-600 hover:text-blue-700 underline underline-offset-4 break-all"
            >
              {verifiedContact.label}
            </a>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Typical response: 24–48 business hours</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FileEdit className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-black text-slate-900">Write for SmartTools</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Are you a CPA, CFP, CFA, or fintech engineer? Submit data-backed financial guides for E-E-A-T review.
          </p>
          <div className="pt-2">
            <Link
              href="/write-for-us"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700"
            >
              View Submission Rules <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-7 border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-black text-slate-900">Editorial Review Board</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Meet the verified financial strategists and software engineers who audit our formulas and guides.
          </p>
          <div className="pt-2">
            <Link
              href="/contributors"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              Meet Our Contributors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Reporting & Quick Links */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 space-y-5">
          <h2 className="text-xl font-black text-slate-900">
            Reporting a Calculator Issue?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            To help our engineering team reproduce and verify a calculation question quickly, please include:
          </p>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>The exact calculator URL or page name where you noticed the issue.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>The input numbers used (loan amount, rate, term, tax filing status, or state).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>The displayed output versus your expected result or reference benchmark.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-5">
          <h2 className="text-xl font-black text-slate-900">
            Popular Calculators &amp; Guides
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Looking for a specific financial tool or methodology guide? Jump straight in:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/loans/mortgage-calculator"
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/70 hover:border-blue-200 transition-colors text-sm font-bold text-slate-800"
            >
              <span className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-blue-600" />
                Mortgage Calculator
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link
              href="/tax/paycheck-calculator"
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/70 hover:border-blue-200 transition-colors text-sm font-bold text-slate-800"
            >
              <span className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-600" />
                Paycheck Calculator
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link
              href="/loans/loan-comparison"
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/70 hover:border-blue-200 transition-colors text-sm font-bold text-slate-800"
            >
              <span className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-indigo-600" />
                Loan Comparison
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link
              href="/en/blog"
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-blue-50 border border-slate-200/70 hover:border-blue-200 transition-colors text-sm font-bold text-slate-800"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-600" />
                Financial Guides
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
