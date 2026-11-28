"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings2, Menu, X, ArrowRight, ChevronDown, Search, Calculator } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const NAV_LINKS = [
  {
    label: 'Mortgage & Loans',
    items: [
      { href: '/loans/mortgage-calculator', label: 'Mortgage' },
      { href: '/loans/fha-loan-calculator', label: 'FHA Loan' },
      { href: '/loans/va-loan-calculator', label: 'VA Loan' },
      { href: '/loans/usda-loan-calculator', label: 'USDA Loan' },
      { href: '/loans/home-equity-loan-calculator', label: 'Home Equity' },
      { href: '/loans/home-improvement-loan-calculator', label: 'Home Improvement' },
      { href: '/loans/home-loan-approval-calculator', label: 'Loan Approval' },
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
  { href: '/en/blog', label: 'Guides' },
];

interface SearchableCalculator {
  title: string;
  category: string;
  href: string;
}

const ALL_CALCULATORS: SearchableCalculator[] = [
  { title: 'Mortgage Calculator', category: 'Mortgage & Loans', href: '/loans/mortgage-calculator' },
  { title: 'FHA Home Loan Calculator', category: 'Mortgage & Loans', href: '/loans/fha-loan-calculator' },
  { title: 'VA Home Loan Calculator', category: 'Mortgage & Loans', href: '/loans/va-loan-calculator' },
  { title: 'USDA Home Loan Calculator', category: 'Mortgage & Loans', href: '/loans/usda-loan-calculator' },
  { title: 'Home Equity Loan & LTV Calculator', category: 'Mortgage & Loans', href: '/loans/home-equity-loan-calculator' },
  { title: 'Home Improvement & Renovation Loan Calculator', category: 'Mortgage & Loans', href: '/loans/home-improvement-loan-calculator' },
  { title: 'Home Loan Approval & Credit Score Calculator', category: 'Mortgage & Loans', href: '/loans/home-loan-approval-calculator' },
  { title: 'Auto Loan Calculator', category: 'Mortgage & Loans', href: '/loans/auto-loan-calculator' },
  { title: 'Loan Comparison Calculator', category: 'Mortgage & Loans', href: '/loans/loan-comparison' },
  { title: 'Personal Loan Calculator', category: 'Mortgage & Loans', href: '/loans/personal-loan-calculator' },
  { title: 'Mortgage Refinance Calculator', category: 'Mortgage & Loans', href: '/loans/refinance-calculator' },
  { title: 'Debt Consolidation Calculator', category: 'Mortgage & Loans', href: '/loans/debt-consolidation-calculator' },
  { title: 'Debt-to-Income (DTI) Calculator', category: 'Mortgage & Loans', href: '/loans/debt-to-income-calculator' },
  { title: '611 Credit Score Auto Loan Calculator', category: 'Mortgage & Loans', href: '/loans/611-credit-score-auto-loan-calculator' },
  { title: 'Student Loan Calculator', category: 'Student Loans', href: '/loans/student-loan-calculator' },
  { title: 'Student Loan Forgiveness Calculator', category: 'Student Loans', href: '/loans/student-loan-forgiveness' },
  { title: 'Student Loan Refinance Calculator', category: 'Student Loans', href: '/loans/student-loan-refinance' },
  { title: 'Credit Card Payoff Calculator', category: 'Credit & Debt', href: '/credit/credit-card-payoff-calculator' },
  { title: '0% APR Balance Transfer Calculator', category: 'Credit & Debt', href: '/credit/balance-transfer-calculator' },
  { title: 'Loan by Credit Score Calculator', category: 'Credit & Debt', href: '/credit/credit-score-loan-calculator' },
  { title: 'Credit Utilization Ratio Calculator', category: 'Credit & Debt', href: '/credit/credit-utilization-calculator' },
  { title: 'Salary & Income Tax Calculator 2026', category: 'Tax & Salary', href: '/tax/income-tax-calculator' },
  { title: 'Capital Gains Tax Calculator', category: 'Tax & Salary', href: '/tax/capital-gains-tax-calculator' },
  { title: 'Paycheck Deduction Calculator', category: 'Tax & Salary', href: '/tax/paycheck-calculator' },
  { title: 'Retirement Calculator', category: 'Investing & Growth', href: '/investing/retirement-calculator' },
  { title: '401(k) Contribution Calculator', category: 'Investing & Growth', href: '/investing/401k-calculator' },
  { title: 'Retirement Opportunity Cost Calculator', category: 'Investing & Growth', href: '/investing/retirement-opportunity-cost-calculator' },
  { title: 'Compound Interest Calculator', category: 'Investing & Growth', href: '/investing/compound-interest-calculator' },
  { title: 'Dividend Reinvestment (DRIP) Calculator', category: 'Investing & Growth', href: '/investing/dividend-calculator' },
  { title: 'Roth IRA Growth Calculator', category: 'Investing & Growth', href: '/investing/roth-ira-calculator' },
  { title: 'Body Mass Index (BMI) Calculator', category: 'Health & Wellness', href: '/health-tools/bmi' },
  { title: 'How to Calculate Mortgage Payments (Guide)', category: 'Financial Guides', href: '/en/blog/mortgage-calculator-estimate-your-monthly-home-payments' },
  { title: 'How Much House Can I Afford? (Guide)', category: 'Financial Guides', href: '/en/blog/how-much-house-can-i-afford-free-mortgage-affordability-calculator' },
  { title: 'Financial Guides & Editorial Blog', category: 'Financial Guides', href: '/en/blog' },
];

export default function Header() {
  const pathname = usePathname();
  const { setSettingsOpen } = useSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleOpenSearch = () => {
    setIsSearchOpen(true);
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  // Real-time matching calculators for the instant dropdown
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_CALCULATORS.filter((calc) =>
      calc.title.toLowerCase().includes(q) ||
      calc.category.toLowerCase().includes(q) ||
      calc.href.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu and search on path change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMobileSubmenu(null);
    setIsNavigating(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  }, [pathname]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setIsSearchOpen(false);
      }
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
        <div className="w-full max-w-7xl mx-auto px-4 py-3.5 flex justify-between items-center">
          {/* // Header content wrapper: */}
          {/* <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> */}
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

          {/* Center Section: Either Desktop Nav (when search closed) OR Center Search Bar (when search open) */}
          {!isSearchOpen ? (
            <nav className="hidden md:flex mx-2 items-center gap-1.5 bg-slate-100/50 p-1 rounded-2xl border border-slate-200/50 animate-in fade-in duration-200">
              {NAV_LINKS.map((link) => {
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
                      : 'text-slate-500 hover:text-slate-900 hover:bg-white/50 active:bg-slate-100'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          ) : (
            <div className="flex-1 max-w-xl mx-2 sm:mx-6 relative animate-in fade-in zoom-in-95 duration-150" ref={searchContainerRef}>
              <div className="flex items-center bg-slate-100/90 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 focus-within:border-blue-400 border border-slate-200 rounded-2xl transition-all duration-200 px-3.5 py-1.5 shadow-xs">
                <Search className="w-4 h-4 text-slate-400 shrink-0 ml-0.5" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search calculators (e.g. mortgage, loan, tax, 401k)..."
                  aria-label="Search calculators"
                  className="w-full bg-transparent px-3 text-xs sm:text-sm font-semibold text-slate-800 placeholder-slate-400 outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="cursor-pointer w-5 h-5 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 transition-colors mr-1 shrink-0"
                    aria-label="Clear search text"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  className="cursor-pointer px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 rounded-md transition-colors shrink-0"
                  aria-label="Close search"
                >
                  Esc
                </button>
              </div>

              {/* Live Search Floating Dropdown */}
              {searchQuery.trim().length > 0 && (
                <div className="fixed left-3 right-3 top-[66px] sm:absolute sm:left-0 sm:right-0 sm:top-full sm:mt-2 bg-white/98 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl shadow-slate-300/60 overflow-hidden z-50 p-2 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                    <span>Matching Calculators</span>
                    <span>{searchResults.length} {searchResults.length === 1 ? 'match' : 'matches'}</span>
                  </div>

                  <div className="max-h-72 sm:max-h-80 overflow-y-auto divide-y divide-slate-50 py-1">
                    {searchResults.length > 0 ? (
                      searchResults.map((calc) => (
                        <Link
                          key={calc.href}
                          href={calc.href}
                          onClick={() => {
                            setIsNavigating(true);
                            handleCloseSearch();
                          }}
                          className="group flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50/70 transition-all text-left"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                              <Calculator className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="block text-xs font-bold text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                                {calc.title}
                              </span>
                              <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                                {calc.category}
                              </span>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </Link>
                      ))
                    ) : (
                      <div className="p-6 text-center text-slate-400 space-y-1">
                        <p className="text-xs font-bold text-slate-600">No calculators found</p>
                        <p className="text-[11px] text-slate-400">
                          Try searching for <span className="font-semibold text-blue-600">loan</span>, <span className="font-semibold text-blue-600">tax</span>, or <span className="font-semibold text-blue-600">mortgage</span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Search Trigger Button (visible when search is closed) */}
            {!isSearchOpen && (
              <button
                type="button"
                onClick={handleOpenSearch}
                className="cursor-pointer flex items-center justify-center w-10 h-10 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-2xl text-xs font-bold transition-all duration-200 border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-sm active:scale-95"
                aria-label="Open calculator search"
              >
                <Search className="w-4 h-4" />
                {/* <span className="hidden sm:inline">Search...</span> */}
              </button>
            )}
            {/* Settings Button (Desktop Only) */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="cursor-pointer hidden md:flex items-center justify-center gap-2 h-11 px-4 sm:px-5 bg-slate-900 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all shadow-xl shadow-slate-200 hover:shadow-slate-300"
              aria-label="App preferences"
            >
              <Settings2 className="w-4 h-4" />
              <span className="hidden lg:inline">Preferences</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="cursor-pointer md:hidden w-11 h-11 flex items-center justify-center text-slate-600 hover:bg-slate-100/80 rounded-2xl transition-all active:scale-90"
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
            {NAV_LINKS.map((link) => {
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
