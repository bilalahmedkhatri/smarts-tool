"use client";

import React, { ReactNode } from 'react';
import { DollarSign } from 'lucide-react';
import CurrencyIcon from './CurrencyIcon';

interface ResultCardProps {
  label?: string;
  title?: string;
  value: string;
  subtitle?: string;
  description?: string | ReactNode;
  color?: string;
  highlight?: boolean;

  icon?: ReactNode;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
}

export default function ResultCard({ label, title, value, subtitle, description, color, highlight, icon, trend }: ResultCardProps) {
  const displayLabel = label || title || '';
  const displaySubtitle = subtitle || description || '';

  let renderedIcon = icon;
  if (
    React.isValidElement(icon) &&
    (icon.type === DollarSign ||
      (icon.type as any)?.displayName === 'DollarSign' ||
      (icon.type as any)?.name === 'DollarSign')
  ) {
    renderedIcon = <CurrencyIcon className={(icon.props as any)?.className} />;
  }

  return (
    <div className={`group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-full transition-all hover:border-blue-200 hover:shadow-md ${highlight ? 'ring-2 ring-blue-100 border-blue-200' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="bg-slate-50 p-2.5 rounded-xl group-hover:bg-blue-50 transition-colors">
          {renderedIcon || <div className="w-5 h-5 bg-slate-200 rounded-full animate-pulse" />}
        </div>
        {trend && (
          <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-tighter ${
            trend.isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {trend.value}
          </span>
        )}
      </div>
      
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">{displayLabel}</p>
        <h3 className={`text-xl sm:text-2xl font-black tracking-tight break-all ${highlight ? 'text-blue-600' : 'text-slate-900'}`}>
          {value}
        </h3>
        {displaySubtitle && (
          <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide truncate">
            {displaySubtitle}
          </div>
        )}
      </div>
    </div>
  );
}
