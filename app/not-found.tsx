"use client";

import Link from 'next/link';
import { FileQuestion, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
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
          Page Not Found
        </h2>
        
        <p className="text-slate-600 mb-10 leading-relaxed">
          The calculator or page you are looking for doesn&apos;t exist or has been moved. 
          Use the buttons below to find your way back.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

        <div className="mt-12 grid grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tools</h4>
            <Link href="/salary-tax" className="text-sm font-bold text-slate-700 hover:text-blue-600">Salary Tax</Link>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tools</h4>
            <Link href="/bmi" className="text-sm font-bold text-slate-700 hover:text-blue-600">BMI Calc</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
