"use client";

import Link from 'next/link';
import { FileQuestion, Home, ArrowLeft, BookOpen, Calculator, Wallet, TrendingUp, Shield, Heart, GraduationCap, Car } from 'lucide-react';

const calculatorLinks = [
  { category: 'Mortgages', href: '/loans/mortgage-calculator', icon: Home },
  { category: 'Auto Loans', href: '/loans/auto-loan-calculator', icon: Car },
  { category: 'Personal Loans', href: '/loans/personal-loan-calculator', icon: Wallet },
  { category: 'Student Loans', href: '/loans/student-loan-forgiveness', icon: GraduationCap },
  { category: 'Credit Cards', href: '/credit/credit-card-payoff-calculator', icon: Shield },
  { category: 'Tax', href: '/tax/income-tax-calculator', icon: Calculator },
  { category: 'Investing', href: '/investing/401k-calculator', icon: TrendingUp },
  { category: 'Health', href: '/health-tools/bmi', icon: Heart },
];

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 max-w-2xl w-full shadow-xl shadow-slate-200/50 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 mb-6">
          <FileQuestion className="w-8 h-8" />
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4 tracking-tighter">
          404
        </h1>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4">
          Page Not Found
        </h2>

        <p className="text-slate-600 mb-10 leading-relaxed">
          The calculator or page you are looking for doesn&apos;t exist or has been moved.
          Try one of the calculators below or go back to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        <div className="text-left">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            All Calculators
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {calculatorLinks.map(({ category, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-blue-50 hover:border-blue-200 transition-colors"
              >
                <Icon className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-semibold text-slate-700">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}