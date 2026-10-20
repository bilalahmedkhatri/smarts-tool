"use client";

import Link from 'next/link';
import { FileQuestion, Home, ArrowLeft, Car, HomeIcon, GraduationCap } from 'lucide-react';

export default function LoansNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 max-w-lg w-full shadow-xl shadow-slate-200/50 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 mb-6">
          <FileQuestion className="w-8 h-8" />
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4 tracking-tighter">
          404
        </h1>
        
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4">
          Loan Tool Not Found
        </h2>
        
        <p className="text-slate-600 mb-10 leading-relaxed">
          The specific loan calculator you are looking for doesn&apos;t exist. 
          Try one of our most popular loan tools below.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
          <Link href="/" className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
            <HomeIcon className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-bold text-slate-700">Mortgage</span>
          </Link>
          <Link href="/loans/auto-loan-calculator" className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
            <Car className="w-5 h-5 text-indigo-600" />
            <span className="text-sm font-bold text-slate-700">Auto Loan</span>
          </Link>
          <Link href="/loans/student-loan-calculator" className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
            <GraduationCap className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-bold text-slate-700">Student Loan</span>
          </Link>
          <Link href="/loans/loan-comparison" className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
            <Home className="w-5 h-5 text-slate-600" />
            <span className="text-sm font-bold text-slate-700">Comparison</span>
          </Link>
        </div>
        
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200 w-full"
        >
          <Home className="w-5 h-5" />
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}
