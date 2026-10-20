"use client";

import Link from 'next/link';
import { FileQuestion, Home, TrendingUp, PiggyBank } from 'lucide-react';

export default function InvestingNotFound() {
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
          Investing Tool Not Found
        </h2>
        
        <p className="text-slate-600 mb-10 leading-relaxed">
          We couldn&apos;t find that specific investment calculator. 
          Check out our most popular wealth-building tools below.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
          <Link href="/investing/retirement-calculator" className="flex flex-col p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group">
            <PiggyBank className="w-6 h-6 text-emerald-600 mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Retirement Planner</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Goal Estimation</p>
          </Link>
          <Link href="/investing/compound-interest-calculator" className="flex flex-col p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group">
            <TrendingUp className="w-6 h-6 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-sm font-black text-slate-900 uppercase tracking-tight">Compound Interest</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Growth Projector</p>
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
