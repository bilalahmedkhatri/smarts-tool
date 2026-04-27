"use client";

import { BMIResults, BMI_CATEGORIES, UnitSystem } from '../../lib/bmi-utils';
import ResultCard from '../../components/common/ResultCard';

import { Info, Scale, Target, Activity } from 'lucide-react';

interface BMIResultsProps {
  results: BMIResults;
  unitSystem: UnitSystem;
}

export function BMIResultsView({ results, unitSystem }: BMIResultsProps) {
  const weightUnit = unitSystem === 'imperial' ? 'lbs' : 'kg';

  // Calculate position on the gauge (0 to 100)
  // We map BMI range 15 to 40
  const gaugePercent = Math.min(Math.max(((results.bmi - 15) / (40 - 15)) * 100, 0), 100);

  return (
    <div className="flex flex-col gap-8">
      {/* Primary BMI Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: results.categoryColor }} />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Body Mass Index</h3>
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-black text-slate-800 tracking-tight">{results.bmi}</span>
              <span className="text-xl font-bold px-3 py-1 rounded-lg" style={{ backgroundColor: results.categoryColor + '20', color: results.categoryColor }}>
                {results.category}
              </span>
            </div>
          </div>

          <div className="flex-1 max-w-sm w-full">
             <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden flex mb-2">
                {BMI_CATEGORIES.map((cat, i) => {
                  // Approximate widths for the gauge categories
                  const ranges = [3.5, 6.5, 5, 5, 5, 15]; // Rough width mapping for 15-40 BMI
                  return (
                    <div 
                      key={i} 
                      className="h-full first:rounded-l-full last:rounded-r-full border-r border-white/20 last:border-0"
                      style={{ width: `${(100/BMI_CATEGORIES.length)}%`, backgroundColor: cat.color }}
                    />
                  );
                })}
                {/* Pointer */}
                <div 
                  className="absolute top-0 w-1 h-full bg-white shadow-lg transition-all duration-500 ease-out z-10"
                  style={{ left: `${gaugePercent}%`, transform: 'translateX(-50%)' }}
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
                <p className="text-sm font-black text-slate-700">{results.healthyWeightRange.min} - {results.healthyWeightRange.max} {weightUnit}</p>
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
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Category</p>
                <p className="text-sm font-black text-slate-700">{results.category}</p>
              </div>
           </div>
        </div>
      </div>

      {/* Info Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
             <Scale className="w-5 h-5 text-indigo-600" />
             Understanding BMI
           </h3>
           <p className="text-sm text-slate-600 leading-relaxed">
             Body Mass Index (BMI) is a measurement of a person's leanness or corpulence based on their height and weight, and is intended to quantify tissue mass. It is widely used as a general indicator of whether a person has a healthy body weight for their height.
           </p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
           <h3 className="text-lg font-bold text-slate-800 mb-4">BMI Categories</h3>
           <div className="space-y-3">
             {BMI_CATEGORIES.slice(0, 4).map((cat, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                   {cat.label}
                 </div>
                 <span className="text-xs font-bold text-slate-400">{cat.min} - {cat.max === 100 ? '40+' : cat.max}</span>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
