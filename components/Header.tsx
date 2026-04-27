import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex justify-between items-center shrink-0">
      <Link href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-900">Smart<span className="text-blue-600">Tools</span></span>
      </Link>
      <nav className="hidden md:flex gap-6 text-sm font-bold text-slate-600 uppercase tracking-wider">
        <Link href="/" className="hover:text-blue-600 transition-colors">Mortgage</Link>
        <Link href="/salary-tax" className="hover:text-blue-600 transition-colors">Salary Tax</Link>
        <Link href="/bmi" className="hover:text-blue-600 transition-colors">BMI</Link>
        <Link href="/investment" className="hover:text-blue-600 transition-colors">Investment</Link>
        <Link href="/loan-comparison" className="hover:text-blue-600 transition-colors">Loan-Comparison</Link>
      </nav>
      <div className="flex gap-2">
        <button className="bg-slate-900 text-white px-4 py-2 rounded font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-sm hidden sm:block">
          Settings
        </button>
      </div>
    </header>
  );
}
