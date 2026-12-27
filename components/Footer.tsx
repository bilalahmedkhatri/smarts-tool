"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { verifiedContact } from '@/lib/site-contact';

const FOOTER_SECTIONS = [
  {
    title: 'Lending',
    links: [
      { href: '/loans/mortgage-calculator', label: 'Mortgage' },
      { href: '/loans/fha-loan-calculator', label: 'FHA Loan' },
      { href: '/loans/va-loan-calculator', label: 'VA Loan' },
      { href: '/loans/usda-loan-calculator', label: 'USDA Loan' },
      { href: '/loans/home-equity-loan-calculator', label: 'Home Equity' },
      { href: '/loans/home-improvement-loan-calculator', label: 'Home Improvement' },
      { href: '/loans/home-loan-approval-calculator', label: 'Loan Approval' },
      { href: '/loans/auto-loan-calculator', label: 'Auto Loan' },
      { href: '/loans/personal-loan-calculator', label: 'Personal Loan' },
      { href: '/loans/refinance-calculator', label: 'Refinance' },
      { href: '/loans/loan-comparison', label: 'Comparison' },
      { href: '/loans/debt-consolidation-calculator', label: 'Debt Consolidation' },
    ]
  },
  {
    title: 'Education & Debt',
    links: [
      { href: '/loans/student-loan-calculator', label: 'Student Loan' },
      { href: '/loans/student-loan-forgiveness', label: 'Forgiveness' },
      { href: '/loans/student-loan-refinance', label: 'Student Refinance' },
      { href: '/credit/credit-card-payoff-calculator', label: 'Card Payoff' },
      { href: '/credit/balance-transfer-calculator', label: 'Balance Transfer' },
      { href: '/credit/credit-score-loan-calculator', label: 'Credit Score' },
    ]
  },
  {
    title: 'Finance & Health',
    links: [
      { href: '/tax/income-tax-calculator', label: 'Income Tax' },
      { href: '/tax/paycheck-calculator', label: 'Paycheck' },
      { href: '/investing/retirement-calculator', label: 'Retirement' },
      { href: '/investing/401k-calculator', label: '401(k)' },
      { href: '/investing/retirement-opportunity-cost-calculator', label: 'Opp Cost' },
      { href: '/investing/compound-interest-calculator', label: 'Compound Interest' },
      { href: '/health-tools/bmi', label: 'BMI Calculator' },
    ]
  },
  {
    title: 'Editorial & Research',
    links: [
      { href: '/contributors', label: 'Editorial Staff' },
      { href: '/write-for-us', label: '+ Write for Us' },
      { href: '/en/blog', label: 'Financial Guides' },
    ]
  }
];

const SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/profile.php?id=61598365220544', label: 'Facebook', icon: Facebook },
  { href: 'https://www.linkedin.com/company/e-sahulat/', label: 'LinkedIn', icon: Linkedin },
  { href: 'https://www.youtube.com/', label: 'YouTube', icon: Youtube },
  { href: 'https://www.instagram.com/', label: 'Instagram', icon: Instagram },
];

export default function Footer() {
  const [city, setCity] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchCity = async () => {
      try {
        const res = await fetch("/api/geo");
        const data = await res.json();
        if (isMounted && data.city) {
          setCity(data.city);
        }
      } catch (err) {
        // Fallback gracefully without throwing
      }
    };
    fetchCity();
    return () => { isMounted = false; };
  }, []);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white pt-16 pb-8">
      <div className="w-full max-w-7xl px-4 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand Section */}
          <div className="md:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                <img src="/logo.svg" alt="E-Sahulat" className="w-4.5 h-4.5 brightness-0 invert" />
              </div>
              <span className="font-black text-xl tracking-tight text-slate-900">
                Smart<span className="text-blue-600">Tools</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed font-medium">
              Premium financial tools designed for precision and ease of use.
              Helping you make smarter decisions with data-driven insights.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[20px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
                >
                  <social.icon aria-hidden="true" className="inline-block w-4 h-4 mr-1.5 align-[-3px]" strokeWidth={2.25} />
                </a>
              ))}
            </div>
            {/* Conditional Location Section - Only renders when city is resolved client-side */}
            {city && (
              <div className="pt-4">
                <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-2">Service Node</h4>
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    {`Regional Access: ${city}`}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Links Section */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="col-span-1">
                <h4 className="font-black text-slate-900 text-[10px] uppercase tracking-widest mb-6">{section.title}</h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-slate-500 hover:text-blue-600 font-bold transition-colors uppercase tracking-tight">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} E-Sahulat Systems
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <Link href="/contributors" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Editorial Staff</Link>
            <Link href="/write-for-us" className="text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors">+ Write for Us</Link>
            {verifiedContact && <Link href="/contact-us" className="text-[10px] font-black text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors">Contact</Link>}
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
