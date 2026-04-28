"use client";

import React, { useState, useEffect } from 'react';
import { Settings2, X, SlidersHorizontal, ChevronUp } from 'lucide-react';

interface ResponsiveCalculatorLayoutProps {
  sidebar: React.ReactNode;
  results: React.ReactNode;
  seo?: React.ReactNode;
}

export default function ResponsiveCalculatorLayout({ 
  sidebar, 
  results, 
  seo 
}: ResponsiveCalculatorLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for sticky button visibility/styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSidebarOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Desktop Sidebar (lg+) */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-24 self-start">
          {sidebar}
        </aside>

        {/* Results Area */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {results}
        </div>
      </div>

      {/* SEO Section (if provided) */}
      {seo && (
        <div className="mt-16 pt-16 border-t border-slate-200">
          {seo}
        </div>
      )}

      {/* Mobile Input Toggle (FAB / Sticky) */}
      <div className={`lg:hidden fixed bottom-6 right-6 z-40 transition-all duration-300 ${isSidebarOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="flex items-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all font-black uppercase text-xs tracking-widest border-4 border-blue-100"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Adjust Inputs
        </button>
      </div>

      {/* Mobile Sidebar Drawer */}
      <div 
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${
          isSidebarOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500 ${
            isSidebarOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsSidebarOpen(false)}
        />

        {/* Drawer */}
        <aside 
          className={`absolute bottom-0 left-0 right-0 max-h-[90vh] bg-white rounded-t-[40px] shadow-2xl transition-all duration-500 ease-out flex flex-col ${
            isSidebarOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          {/* Handle */}
          <div className="w-full flex justify-center py-4 shrink-0">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
          </div>

          {/* Header */}
          <div className="px-8 pb-4 flex items-center justify-between shrink-0">
            <div>
              <h2 className="text-xl font-black text-slate-900">Modify Inputs</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Parameters</p>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-500 rounded-2xl hover:bg-slate-200 transition-all"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 pb-12 pt-2 custom-scrollbar">
            {sidebar}
          </div>

          {/* Footer Action */}
          <div className="p-6 bg-slate-50 border-t border-slate-100 shrink-0">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-800 transition-all"
            >
              View Results
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
