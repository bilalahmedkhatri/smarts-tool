"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings2, Menu, X, ArrowRight } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on path change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex justify-between items-center shrink-0 sticky top-0 z-40 transition-all duration-300">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2.5 shrink-0 hover:opacity-80 transition-opacity"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200/50">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="font-black text-xl tracking-tight text-slate-900 hidden xs:block">
            Smart<span className="text-blue-600">Tools</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Settings Button (Desktop Only) */}
          <button
            onClick={() => setSettingsOpen(true)}
            className="hidden md:flex items-center justify-center gap-2 h-11 px-4 sm:px-5 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200 hover:shadow-slate-300"
            aria-label="App preferences"
          >
            <Settings2 className="w-4 h-4" />
            <span className="hidden lg:inline">Preferences</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-100/80 rounded-2xl transition-all active:scale-90"
            aria-label="Open navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Glass Overlay */}
        <div 
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-500 ease-in-out ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer Content */}
        <aside 
          className={`absolute top-0 right-0 h-full w-full max-w-[300px] bg-white shadow-2xl transition-all duration-500 flex flex-col overflow-hidden ${
            mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}
        >
          {/* Menu Header */}
          <div className="p-6 flex items-center justify-end">
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 flex items-center justify-center text-slate-400 hover:bg-slate-100 rounded-2xl transition-all active:scale-90"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-6 py-2 space-y-1">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-6 mt-2">Calculators</div>
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`group flex items-center justify-between py-4 px-4 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'text-blue-600' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-black uppercase tracking-widest">{label}</span>
                  <ArrowRight className={`w-4 h-4 transition-all duration-300 ${
                    isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="p-8 pt-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSettingsOpen(true);
              }}
              className="w-full flex items-center justify-center gap-3 py-5 bg-slate-900 text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-[0.96]"
            >
              <Settings2 className="w-4 h-4" />
              User Preferences
            </button>
            <p className="text-[10px] text-slate-400 text-center font-bold uppercase tracking-widest">
              v1.0.4 Premium Edition
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
