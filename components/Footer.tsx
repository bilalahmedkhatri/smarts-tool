import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto py-12 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="font-bold text-xl tracking-tight text-slate-900">Smart<span className="text-blue-600">Tools</span></span>
            <p className="mt-4 text-slate-500 text-sm max-w-xs leading-relaxed font-medium">
              Empowering your financial decisions with premium, accurate, and easy-to-use calculation tools.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-widest mb-4">Calculators</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-slate-500 hover:text-blue-600 font-medium">Mortgage Calculator</Link></li>
              <li><Link href="/salary-tax" className="text-sm text-slate-500 hover:text-blue-600 font-medium">Salary Tax Calculator</Link></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 font-medium">BMI Calculator</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-widest mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 font-medium">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 font-medium">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 font-medium">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} SmartTools Systems. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <span className="text-xs font-bold text-slate-400">Karachi</span>
            <span className="text-xs font-bold text-slate-400">Moscow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
