"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { US_STATES_MORTGAGE_DATA } from '@/lib/data/us-states-mortgage-2026';
import { Search, MapPin, ArrowRight } from 'lucide-react';

interface MortgageStateDirectoryGridProps {
  currentStateSlug?: string;
  title?: string;
  subtitle?: string;
}

export default function MortgageStateDirectoryGrid({
  currentStateSlug,
  title = "Mortgage & Property Tax Calculators by US State",
  subtitle = "Select any state to calculate monthly payments pre-loaded with 2026 state property tax rates, homeowners insurance averages, and homestead exemptions."
}: MortgageStateDirectoryGridProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStates = useMemo(() => {
    if (!searchTerm.trim()) return US_STATES_MORTGAGE_DATA;
    const q = searchTerm.toLowerCase();
    return US_STATES_MORTGAGE_DATA.filter(s =>
      s.name.toLowerCase().includes(q) || s.abbr.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-8 my-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            50 States + DC Property Tax Data
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="relative min-w-[260px] max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search state (e.g. Florida, TX)..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {filteredStates.map((state) => {
          const isCurrent = state.slug === currentStateSlug;
          const taxPct = (state.effectivePropertyTaxRate * 100).toFixed(2);
          return (
            <Link
              key={state.slug}
              href={`/loans/mortgage-calculator/${state.slug}`}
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
                        : state.effectivePropertyTaxRate <= 0.006
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {taxPct}% Tax
                  </span>
                </div>
                <h3 className={`text-xs sm:text-sm font-bold truncate ${isCurrent ? 'text-white' : 'text-slate-800 group-hover:text-blue-600'}`}>
                  {state.name}
                </h3>
              </div>

              <div className={`mt-3 pt-2 border-t flex items-center justify-between text-[10px] ${
                isCurrent ? 'border-white/20 text-blue-100' : 'border-slate-100 text-slate-400 group-hover:text-blue-600'
              }`}>
                <span>${(state.medianHomePrice / 1000).toFixed(0)}k med.</span>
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
