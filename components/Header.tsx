"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings2, Menu, X, ArrowRight, ChevronDown, Search } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const NAV_LINKS = [
  {
    label: 'Mortgage & Loans',
    items: [
      { href: '/loans/mortgage-calculator', label: 'Mortgage' },
      { href: '/loans/auto-loan-calculator', label: 'Auto Loan' },
      { href: '/loans/loan-comparison', label: 'Comparison' },
      { href: '/loans/personal-loan-calculator', label: 'Personal Loan' },
      { href: '/loans/refinance-calculator', label: 'Refinance' },
      { href: '/loans/debt-consolidation-calculator', label: 'Debt Consolidation' },
      { href: '/loans/debt-to-income-calculator', label: 'Debt-to-Income' },
      { href: '/loans/611-credit-score-auto-loan-calculator', label: '611 Credit Score' },
    ]
  },
  {
    label: 'Student',
    items: [
      { href: '/loans/student-loan-calculator', label: 'Student Loan' },
      { href: '/loans/student-loan-forgiveness', label: 'Loan Forgiveness' },
      { href: '/loans/student-loan-refinance', label: 'Student Refinance' },
    ]
  },
  {
    label: 'Credit',
    items: [
      { href: '/credit/credit-card-payoff-calculator', label: 'Card Payoff' },
      { href: '/credit/balance-transfer-calculator', label: 'Balance Transfer' },
      { href: '/credit/credit-score-loan-calculator', label: 'Credit Score' },
      { href: '/credit/credit-utilization-calculator', label: 'Utilization' },
    ]
  },
  {
    label: 'Tax & Salary',
    items: [
      { href: '/tax/income-tax-calculator', label: 'Income Tax' },
      { href: '/tax/capital-gains-tax-calculator', label: 'Capital Gains' },
      { href: '/tax/paycheck-calculator', label: 'Paycheck' },
    ]
  },
  {
    label: 'Investing',
    items: [
      { href: '/investing/retirement-calculator', label: 'Retirement' },
      { href: '/investing/401k-calculator', label: '401(k)' },
      { href: '/investing/retirement-opportunity-cost-calculator', label: 'Opp Cost' },
      { href: '/investing/compound-interest-calculator', label: 'Interest' },
      { href: '/investing/dividend-calculator', label: 'Dividend' },
      { href: '/investing/roth-ira-calculator', label: 'Roth IRA' },
    ]
  },
  { href: '/health-tools/bmi', label: 'Health' },
];

export default function Header() {
  const pathname = usePathname();
  const { setSettingsOpen } = useSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const visibleNavLinks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return NAV_LINKS;

    return NAV_LINKS.map((link) => {
      if ('items' in link && link.items) {
        return {
          ...link,
          items: link.items.filter((item) =>
            `${link.label} ${item.label}`.toLowerCase().includes(query)
          ),
        };
      }

      return link;
    }).filter((link) =>
      'items' in link && link.items
        ? link.items.length > 0
        : link.label.toLowerCase().includes(query)
    );
  }, [search]);

  // Close mobile menu on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
    setIsNavigating(false);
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
      {/* Top Loading Bar */}
      {isNavigating && (
        <div className="fixed top-0 left-0 right-0 h-1 z-[100] overflow-hidden">
          <div className="h-full bg-blue-600 animate-loading-bar" />
        </div>
      )}

      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 transition-all duration-300">
        <div className="container mx-auto px-4 py-3.5 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 hover:opacity-80 transition-opacity"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200/50">
              <img src="/logo.svg" alt="SmartTools" className="w-5 h-5 brightness-0 invert" />
            </div>
            <span className="font-black text-xl tracking-tight text-slate-900 hidden xs:block">
              Smart<span className="text-blue-600">Tools</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50">
            {visibleNavLinks.map((link) => {
              if ('items' in link && link.items) {
                const isActive = link.items.some(item =>
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
                );
                return (
                  <div key={link.label} className="relative group">
                    <button
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all duration-200 ${isActive
                        ? 'bg-white text-blue-600 shadow-sm ring-1 ring-slate-200'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                        }`}
                    >
                      {link.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180`} />
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-200/50 overflow-hidden min-w-[200px] p-1.5">
                        {link.items?.map((item) => {
                          const isItemActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setIsNavigating(true)}
                              className={`block px-4 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all active:scale-[0.98] ${isItemActive
                                ? 'bg-blue-50 text-blue-600'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 active:bg-slate-100'
                                }`}
                            >
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive = (link as any).href === '/' ? pathname === '/' : pathname.startsWith((link as any).href);
              return (
                <Link
                  key={(link as any).href}
                  href={(link as any).href}
                  onClick={() => setIsNavigating(true)}
                  className={`px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all duration-200 active:scale-[0.98] ${isActive
                    ? 'bg-white text-blue-600 shadow-lg ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-blue-900 hover:bg-gray-500 active:bg-slate-100'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {searchOpen && (
              <input
                autoFocus
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search calculators"
                aria-label="Search calculators"
                className="h-10 w-52 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            )}
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-600 transition hover:bg-slate-100 hover:text-blue-600"
              aria-label={searchOpen ? 'Close calculator search' : 'Open calculator search'}
              aria-expanded={searchOpen}
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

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
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ${mobileMenuOpen ? 'visible' : 'invisible'
          }`}
      >
        {/* Glass Overlay */}
        <div
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-500 ease-in-out ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer Content */}
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-[320px] bg-white shadow-2xl transition-all duration-500 flex flex-col overflow-hidden ${mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
        >
          {/* Menu Header */}
          <div className="p-6 flex items-center justify-between">
            <span className="font-black text-xl tracking-tight text-slate-900">
              Menu
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 flex items-center justify-center text-slate-400 hover:bg-slate-100 rounded-2xl transition-all active:scale-90"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto px-6 py-2 space-y-2">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-4">Calculators</div>
            {visibleNavLinks.map((link) => {
              if ('items' in link && link.items) {
                const isOpen = openMobileSubmenu === link.label;
                const isActive = link.items.some(item =>
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
                );
                return (
                  <div key={link.label} className="space-y-1">
                    <button
                      onClick={() => setOpenMobileSubmenu(isOpen ? null : link.label)}
                      className={`w-full flex items-center justify-between py-4 px-4 rounded-xl transition-all duration-300 ${isActive ? 'text-blue-600 bg-blue-50/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                    >
                      <span className="text-sm font-black uppercase tracking-widest">{link.label}</span>
                      <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="pl-4 space-y-1 mt-1 animate-in fade-in slide-in-from-top-2 duration-300">
                        {link.items?.map((item) => {
                          const isItemActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setIsNavigating(true)}
                              className={`flex items-center justify-between py-3 px-4 rounded-xl transition-all active:scale-[0.98] active:bg-slate-50 ${isItemActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
                                }`}
                            >
                              <span className="text-[11px] font-bold uppercase tracking-widest">{item.label}</span>
                              <ArrowRight className="w-3 h-3" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = (link as any).href === '/' ? pathname === '/' : pathname.startsWith((link as any).href);
              return (
                <Link
                  key={(link as any).href}
                  href={(link as any).href}
                  className={`group flex items-center justify-between py-4 px-4 rounded-xl transition-all duration-300 ${isActive
                    ? 'text-blue-600 bg-blue-50/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                >
                  <span className="text-sm font-black uppercase tracking-widest">{link.label}</span>
                  <ArrowRight className={`w-4 h-4 transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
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
              v1.0.5 Premium Edition
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
