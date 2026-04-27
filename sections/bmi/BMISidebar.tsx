"use client";

import { BMIInputs, UnitSystem } from '../../lib/bmi-utils';
import CalculatorInput from '../../components/common/CalculatorInput';

import { User, Weight, Ruler, Calendar, Venus, Mars } from 'lucide-react';

interface BMISidebarProps {
  inputs: BMIInputs;
  onUpdate: (updates: Partial<BMIInputs>) => void;
}

export function BMISidebar({ inputs, onUpdate }: BMISidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-sm z-10 lg:sticky lg:top-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-1">Your Details</h2>
        <p className="text-xs text-slate-500 font-medium">Enter your physical information</p>
      </div>

      <div className="flex flex-col gap-5">
        {/* Unit System Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => onUpdate({ unitSystem: 'imperial' })}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              inputs.unitSystem === 'imperial'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            US Units
          </button>
          <button
            onClick={() => onUpdate({ unitSystem: 'metric' })}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
              inputs.unitSystem === 'metric'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Metric
          </button>
        </div>

        {/* Gender Toggle */}
        <div className="flex gap-4">
          <button
            onClick={() => onUpdate({ gender: 'male' })}
            className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 rounded-xl transition-all ${
              inputs.gender === 'male'
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                : 'border-slate-100 hover:border-slate-200 text-slate-500'
            }`}
          >
            <Mars className="w-5 h-5" />
            <span className="font-semibold">Male</span>
          </button>
          <button
            onClick={() => onUpdate({ gender: 'female' })}
            className={`flex-1 flex items-center justify-center gap-2 py-3 border-2 rounded-xl transition-all ${
              inputs.gender === 'female'
                ? 'border-pink-600 bg-pink-50 text-pink-700'
                : 'border-slate-100 hover:border-slate-200 text-slate-500'
            }`}
          >
            <Venus className="w-5 h-5" />
            <span className="font-semibold">Female</span>
          </button>
        </div>

        <CalculatorInput
          label="Age"
          value={inputs.age}
          onChange={(v) => onUpdate({ age: v })}
          icon={<Calendar className="w-4 h-4" />}
          suffix="years"
          min={1}
          max={120}
        />

        {inputs.unitSystem === 'imperial' ? (
          <div className="flex gap-4">
            <CalculatorInput
              label="Height (ft)"
              value={inputs.heightFt}
              onChange={(v) => onUpdate({ heightFt: v })}
              icon={<Ruler className="w-4 h-4" />}
              suffix="ft"
              min={1}
              max={8}
            />
            <CalculatorInput
              label="Height (in)"
              value={inputs.heightIn}
              onChange={(v) => onUpdate({ heightIn: v })}
              suffix="in"
              min={0}
              max={11}
            />
          </div>
        ) : (
          <CalculatorInput
            label="Height"
            value={inputs.heightCm}
            onChange={(v) => onUpdate({ heightCm: v })}
            icon={<Ruler className="w-4 h-4" />}
            suffix="cm"
            min={50}
            max={250}
          />
        )}

        <CalculatorInput
          label="Weight"
          value={inputs.weight}
          onChange={(v) => onUpdate({ weight: v })}
          icon={<Weight className="w-4 h-4" />}
          suffix={inputs.unitSystem === 'imperial' ? 'lbs' : 'kg'}
          min={5}
          max={1000}
        />
      </div>

      <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
        <p className="text-xs text-indigo-700 leading-relaxed">
          <strong>Note:</strong> BMI is a general indicator of body fat and is not a direct measurement of body fat percentage.
        </p>
      </div>
    </aside>
  );
}
