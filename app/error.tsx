'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application Error:', error);
  }, [error]);

  return (
    <main className="flex-1 flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-red-100 rounded-3xl flex items-center justify-center text-red-600 shadow-inner">
            <AlertCircle className="w-10 h-10" />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-black text-slate-900">Something went wrong</h1>
          <p className="text-slate-500 text-sm font-medium leading-relaxed">
            We encountered an unexpected error while processing your request. Our team has been notified.
          </p>
          {error.digest && (
            <p className="text-[10px] font-mono text-slate-400 bg-slate-100 py-1 px-2 rounded inline-block">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 hover:text-slate-900 active:scale-95 transition-all shadow-sm"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 text-left">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Quick Navigation</h3>
          <ul className="space-y-3">
            {[
              { href: '/', label: 'Mortgage Calculator' },
              { href: '/salary-tax', label: 'Salary Tax Estimator' },
              { href: '/bmi', label: 'BMI Health Tool' },
              { href: '/investment', label: 'Investment Growth' },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600/30" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
