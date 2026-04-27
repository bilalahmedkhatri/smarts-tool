"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings2 } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const NAV_LINKS = [
  { href: '/', label: 'Mortgage' },
  { href: '/salary-tax', label: 'Salary Tax' },
  { href: '/bmi', label: 'BMI' },
  { href: '/investment', label: 'Investment' },
  { href: '/loan-comparison', label: 'Loan' },
];

export default function Header() {
  const pathname = usePathname();
  const { setSettingsOpen } = useSettings();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex justify-between items-center shrink-0 sticky top-0 z-30">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm shadow-blue-200">
          <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="font-black text-xl tracking-tight text-slate-900">
          Smart<span className="text-blue-600">Tools</span>
        </span>
      </Link>

      {/* Nav */}
      <nav className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map(({ href, label }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Settings Button */}
      <button
        onClick={() => setSettingsOpen(true)}
        className="flex items-center gap-2 h-9 px-4 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-700 active:scale-95 transition-all shadow-sm"
        aria-label="Open settings"
      >
        <Settings2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Settings</span>
      </button>
    </header>
  );
}
