"use client";

import { useState, useCallback } from 'react';

interface CalculatorInputProps {
  label: string;
  value: number | string;
  onChange: (val: number) => void;
  icon?: React.ReactNode;
  suffix?: string;
  error?: string;
  helpText?: string;
  type?: 'number' | 'text';
  id?: string;
  className?: string;
  step?: string | number;
  min?: number;
  max?: number;
}

export default function CalculatorInput({
  label,
  value,
  onChange,
  icon,
  suffix,
  error,
  helpText,
  type = 'number',
  id,
  className = '',
  step,
  min,
  max,
}: CalculatorInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback(() => setIsFocused(true), []);
  const handleBlur = useCallback(() => setIsFocused(false), []);

  const displayValue = isFocused && value === 0 ? '' : value;

  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={id} className="text-[10px] font-black text-slate-400 uppercase tracking-widest block px-1">
        {label}
      </label>
      <div className="relative group">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            {icon}
          </span>
        )}
        <input
          type={type}
          id={id}
          value={displayValue}
          step={step}
          min={min}
          max={max}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className={`w-full ${icon ? 'pl-11' : 'pl-4'} ${suffix ? 'pr-12' : 'pr-4'} h-11 bg-slate-50 border-2 rounded-xl focus:bg-white outline-none font-bold text-slate-800 transition-all ${
            error ? 'border-rose-100 focus:border-rose-300 focus:ring-4 focus:ring-rose-50' : 'border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 hover:border-slate-200'
          }`}
        />
        {suffix && (
          <span className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-black tracking-tighter ${suffix.length > 1 ? 'text-[10px]' : 'text-xs'}`}>
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-[10px] text-rose-500 font-bold px-1 uppercase tracking-tight">{error}</p>
      ) : (
        helpText && <p className="text-[10px] text-slate-400 font-medium tracking-wide px-1">{helpText}</p>
      )}
    </div>
  );
}
