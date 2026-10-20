"use client";

import Link from 'next/link';
import { FileQuestion, Home, CreditCard } from 'lucide-react';

export default function CreditNotFound() {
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
          Credit Tool Not Found
        </h2>
        
        <p className="text-slate-600 mb-10 leading-relaxed">
          The credit or debt tool you are looking for doesn&apos;t exist. 
          Please use our main credit card payoff calculator.
        </p>
        
        <div className="space-y-4 mb-8">
          <Link href="/credit/credit-card-payoff-calculator" className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Credit Card Payoff</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase">Debt reduction strategy</p>
              </div>
            </div>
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
