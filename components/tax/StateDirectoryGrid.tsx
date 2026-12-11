"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { US_STATES_TAX_DATA, ZERO_TAX_STATES } from '@/lib/data/us-states-tax-2026';
import { Search, MapPin, Sparkles, ArrowRight } from 'lucide-react';

interface StateDirectoryGridProps {
  currentStateSlug?: string;
  title?: string;
  subtitle?: string;
}

export default function StateDirectoryGrid({
  currentStateSlug,
  title = "Browse Paycheck Calculators by US State",
  subtitle = "Select any state to calculate local take-home pay, state income tax withholdings, and minimum wage comparisons for 2026."
}: StateDirectoryGridProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStates = useMemo(() => {
    if (!searchTerm.trim()) return US_STATES_TAX_DATA;
    const q = searchTerm.toLowerCase();
    return US_STATES_TAX_DATA.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.abbr.toLowerCase().includes(q) ||
      s.taxType.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8 my-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            50 States + DC Localization
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            {subtitle}
          </p>
        </div>

        {/* Search Filter */}
        <div className="relative min-w-[260px] max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search state (e.g. Texas, CA)..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Zero Tax States Quick Strip */}
      {!searchTerm && (
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>9 States With 0% Personal State Income Tax (Keep 100% of State Pay):</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {ZERO_TAX_STATES.map((state) => (
              <Link
                key={state.slug}
                href={`/tax/paycheck-calculator/${state.slug}`}
                prefetch={false}
                className="px-3 py-1 bg-white hover:bg-emerald-600 hover:text-white border border-emerald-200 rounded-lg text-xs font-bold text-emerald-800 transition-colors shadow-2xs"
              >
                {state.name} ({state.abbr}) &rarr;
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Grid of all states */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {filteredStates.map((state) => {
          const isCurrent = state.slug === currentStateSlug;
          return (
            <Link
              key={state.slug}
              href={`/tax/paycheck-calculator/${state.slug}`}
              prefetch={false}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between group ${
                isCurrent
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200'
                  : 'bg-slate-50 hover:bg-white border-slate-200/80 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[11px] font-black uppercase tracking-wider ${isCurrent ? 'text-blue-100' : 'text-slate-400'}`}>
                    {state.abbr}
                  </span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${
                      isCurrent
                        ? 'bg-white/20 text-white'
                        : !state.hasIncomeTax
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {!state.hasIncomeTax ? '0% Tax' : state.topRate}
                  </span>
                </div>
                <h3 className={`text-xs sm:text-sm font-bold truncate ${isCurrent ? 'text-white' : 'text-slate-800 group-hover:text-blue-600'}`}>
                  {state.name}
                </h3>
              </div>

              <div className={`mt-3 pt-2 border-t flex items-center justify-between text-[10px] ${
                isCurrent ? 'border-white/20 text-blue-100' : 'border-slate-100 text-slate-400 group-hover:text-blue-600'
              }`}>
                <span>{state.taxType}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {filteredStates.length === 0 && (
        <p className="text-center text-sm text-slate-500 py-6">
          No states found matching &quot;{searchTerm}&quot;.
        </p>
      )}
    </section>
  );
}
