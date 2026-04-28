"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Mortgage' },
  { href: '/salary-tax', label: 'Salary Tax' },
  { href: '/bmi', label: 'BMI' },
  { href: '/investment', label: 'Investment' },
  { href: '/loan-comparison', label: 'Loan Comparison' },
];

export default function Footer() {
  const [city, setCity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCity = async () => {
      try {
        const res = await fetch("/api/geo");
        const data = await res.json();
        if (data.city) {
          setCity(data.city);
        }
      } catch (err) {
        console.error("Footer geo fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCity();
  }, []);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white pt-16 pb-8">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand Section */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                Smart<span className="text-blue-600">Tools</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed font-medium">
              Premium financial tools designed for precision and ease of use. 
              Helping you make smarter decisions with data-driven insights.
            </p>
          </div>

          {/* Links Section */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="col-span-1">
              <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-6">Calculators</h4>
              <ul className="space-y-4">
                {NAV_LINKS.slice(0, 3).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-blue-600 font-bold transition-colors uppercase tracking-tight">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-1">
              <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-6 invisible md:visible">More</h4>
              <ul className="space-y-4">
                {NAV_LINKS.slice(3).map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-blue-600 font-bold transition-colors uppercase tracking-tight">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Conditional Location Section */}
            {(city || loading) && (
              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-6">Location</h4>
                <div className="flex flex-col gap-4">
                   <span className="text-sm font-bold text-slate-400 uppercase tracking-widest animate-in fade-in duration-500">
                     {loading ? 'Detecting...' : city}
                   </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} SmartTools Systems
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <Link href="/privacy" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Terms</Link>
            <Link href="/disclaimer" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Disclaimer</Link>
            <Link href="/sitemap.xml" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
