"use client";

import { BMIResults, BMI_CATEGORIES, UnitSystem } from '../../lib/bmi-utils';
import ResultCard from '../../components/common/ResultCard';
import { Info, Scale, Target, Activity } from 'lucide-react';

interface BMIResultsProps {
  results: BMIResults;
  unitSystem: UnitSystem;
}

// Map hex colors from bmi-utils to known Tailwind classes
const COLOR_MAP: Record<string, { bg: string; text: string; border: string; light: string }> = {
  '#3b82f6': { bg: 'bg-blue-500',    text: 'text-blue-600',   border: 'border-blue-500',   light: 'bg-blue-50' },
  '#10b981': { bg: 'bg-emerald-500', text: 'text-emerald-600', border: 'border-emerald-500', light: 'bg-emerald-50' },
  '#f59e0b': { bg: 'bg-amber-500',   text: 'text-amber-600',  border: 'border-amber-500',  light: 'bg-amber-50' },
  '#ef4444': { bg: 'bg-red-500',     text: 'text-red-600',    border: 'border-red-500',    light: 'bg-red-50' },
  '#b91c1c': { bg: 'bg-red-700',     text: 'text-red-700',    border: 'border-red-700',    light: 'bg-red-50' },
  '#7f1d1d': { bg: 'bg-red-900',     text: 'text-red-900',    border: 'border-red-900',    light: 'bg-red-50' },
};

// BMI ranges mapped to proportional widths out of the 15–40 gauge (total span = 25)
const GAUGE_WIDTHS = [
  (18.5 - 15) / 25 * 100,  // Underweight: 3.5 out of 25
  (25 - 18.5) / 25 * 100,  // Normal: 6.5 out of 25
  (30 - 25) / 25 * 100,    // Overweight: 5 out of 25
  (35 - 30) / 25 * 100,    // Obese I: 5 out of 25
  (40 - 35) / 25 * 100,    // Obese II: 5 out of 25
  0,                         // Obese III: fill remainder
];

export function BMIResultsView({ results, unitSystem }: BMIResultsProps) {
  const weightUnit = unitSystem === 'imperial' ? 'lbs' : 'kg';
  const colors = COLOR_MAP[results.categoryColor] ?? COLOR_MAP['#10b981'];

  // Gauge position for BMI 15–40
  const gaugePercent = Math.min(Math.max(((results.bmi - 15) / 25) * 100, 0), 100);

  return (
    <div className="flex flex-col gap-8">
      {/* Primary BMI Card */}
      <div className={`bg-white border-2 ${colors.border} rounded-3xl p-8 shadow-sm overflow-hidden relative`}>
        {/* Top accent bar */}
        <div className={`absolute top-0 left-0 w-full h-1.5 ${colors.bg}`} />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Body Mass Index</h3>
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-black text-slate-800 tracking-tight">{results.bmi}</span>
              <span className={`text-xl font-bold px-3 py-1 rounded-xl ${colors.light} ${colors.text}`}>
                {results.category}
              </span>
            </div>
          </div>

          {/* Gauge */}
          <div 
            className="flex-1 max-w-sm w-full"
            style={{
              '--gauge-percent': `${gaugePercent}%`,
              ...GAUGE_WIDTHS.reduce((acc, w, i) => ({ ...acc, [`--gauge-width-${i}`]: `${w}%` }), {})
            } as React.CSSProperties}
          >
            <div className="relative h-4 bg-slate-100 rounded-full overflow-visible flex mb-3">
              {BMI_CATEGORIES.map((cat, i) => {
                const catColors = COLOR_MAP[cat.color] ?? COLOR_MAP['#10b981'];
                return (
                  <div
                    key={i}
                    className={`h-full ${catColors.bg} first:rounded-l-full last:rounded-r-full border-r-2 border-white/30 last:border-0 transition-all`}
                    style={{ 
                      width: i < GAUGE_WIDTHS.length - 1 ? `var(--gauge-width-${i})` : undefined, 
                      flex: i === GAUGE_WIDTHS.length - 1 ? 1 : undefined 
                    } as React.CSSProperties}
                  />
                );
              })}
              {/* Pointer */}
              <div
                className="absolute -top-1 w-2 h-6 bg-white border-2 border-slate-700 shadow-lg rounded-full transition-all duration-500 ease-out z-10"
                style={{ 
                  left: 'var(--gauge-percent)', 
                  transform: 'translateX(-50%)' 
                } as React.CSSProperties}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400">
              <span>15</span>
              <span>18.5</span>
              <span>25</span>
              <span>30</span>
              <span>35</span>
              <span>40+</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Healthy Range</p>
              <p className="text-sm font-black text-slate-700">
                {results.healthyWeightRange.min} – {results.healthyWeightRange.max} {weightUnit}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Ponderal Index</p>
              <p className="text-sm font-black text-slate-700">{results.ponderalIndex} kg/m³</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl ${colors.light} flex items-center justify-center ${colors.text}`}>
              <Info className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Category</p>
              <p className={`text-sm font-black ${colors.text}`}>{results.category}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-600" />
            Understanding BMI
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Body Mass Index (BMI) measures leanness or corpulence based on height and weight. It is widely used as a general indicator of whether a person has a healthy body weight for their height.
          </p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4">BMI Categories</h3>
          <div className="space-y-3">
            {BMI_CATEGORIES.slice(0, 4).map((cat, i) => {
              const catColors = COLOR_MAP[cat.color] ?? COLOR_MAP['#10b981'];
              return (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <div className={`w-2.5 h-2.5 rounded-full ${catColors.bg}`} />
                    {cat.label}
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    {cat.min} – {cat.max === 100 ? '40+' : cat.max}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
