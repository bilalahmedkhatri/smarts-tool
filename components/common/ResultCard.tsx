import React from 'react';

interface ResultCardProps {
  label: string;
  value: string;
  subtitle?: string;
  highlight?: boolean;
}

export default function ResultCard({ label, value, subtitle, highlight }: ResultCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-full transition-all hover:border-blue-200">
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">{label}</p>
        <h3 className={`text-3xl lg:text-4xl font-black tracking-tight ${highlight ? 'text-blue-600' : 'text-slate-800'}`}>
          {value}
        </h3>
      </div>
      {subtitle && (
        <p className={`text-xs font-bold mt-4 tracking-wide uppercase ${highlight ? 'text-emerald-600' : 'text-slate-400'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
