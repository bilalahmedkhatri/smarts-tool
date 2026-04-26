import React from 'react';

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
  step?: string;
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
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-2.5 text-slate-400 font-medium">
            {icon}
          </span>
        )}
        <input
          type={type}
          id={id}
          value={value}
          step={step}
          min={min}
          max={max}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className={`w-full ${icon ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-8' : 'pr-4'} py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
            error ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
          }`}
        />
        {suffix && (
          <span className={`absolute right-3 top-2.5 text-slate-400 font-medium ${suffix.length > 1 ? 'text-[10px]' : ''}`}>
            {suffix}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{error}</p>
      ) : (
        helpText && <p className="text-[10px] text-slate-400 font-medium tracking-wide">{helpText}</p>
      )}
    </div>
  );
}
