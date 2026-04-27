import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="relative">
          <div className="text-[12rem] font-black text-slate-200/50 select-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/50 shadow-2xl shadow-blue-500/10">
              <h1 className="text-3xl font-black text-slate-900 mb-2">Page Not Found</h1>
              <p className="text-slate-500 text-sm font-medium">
                The calculator or page you're looking for doesn't exist or has been moved.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-200"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 hover:text-slate-900 active:scale-95 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>

        <div className="pt-8 grid grid-cols-2 gap-4">
          <Link href="/salary-tax" className="p-4 bg-white rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all text-left">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Check out</span>
            <span className="text-sm font-bold text-slate-800">Salary Tax</span>
          </Link>
          <Link href="/bmi" className="p-4 bg-white rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all text-left">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Check out</span>
            <span className="text-sm font-bold text-slate-800">BMI Calc</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
