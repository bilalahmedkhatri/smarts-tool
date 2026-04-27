"use client";

import { useBMICalculator } from '../../hooks/useBMICalculator';
import { BMISidebar } from './BMISidebar';
import { BMIResultsView } from './BMIResults';
import SectionHeader from '../../components/common/SectionHeader';
import { Suspense } from 'react';


function BMIPageContent() {
  const { inputs, results, updateInputs, isLoaded } = useBMICalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            BMI & Body Mass Index Calculator
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Calculate your Body Mass Index (BMI) to understand your weight status.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Sidebar - Inputs */}
          <div className="lg:col-span-4 order-1">
            <BMISidebar inputs={inputs} onUpdate={updateInputs} />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 order-2 space-y-12">
            {/* Header Section */}
            <SectionHeader
              title="BMI Calculator"
              subtitle="Calculate your Body Mass Index (BMI)"
              description="Calculate your BMI to determine if you're at a healthy weight for your height. Supports both Metric (kg/cm) and Imperial (lbs/ft/in) units."
            />

            {/* Results Section */}
            <BMIResultsView results={results} unitSystem={inputs.unitSystem} />

            {/* Extended Content / SEO Section */}
            <section className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-sm">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Why BMI Matters</h2>
                <div className="prose prose-slate prose-indigo max-w-none space-y-6 text-slate-600">
                  <p>
                    Body Mass Index (BMI) is a simple index of weight-for-height that is commonly used to classify underweight, overweight and obesity in adults. It is defined as the weight in kilograms divided by the square of the height in metres (kg/m²).
                  </p>

                  <h3 className="text-xl font-bold text-slate-800">The BMI Formula</h3>
                  <p>
                    The formula for BMI was developed in the 1830s by Adolphe Quetelet. It is calculated the same way for both adults and children. For adults, BMI is interpreted as a weight status category that does not depend on sex or age.
                  </p>

                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Metric Units:</strong> BMI = weight (kg) / [height (m)]²</li>
                    <li><strong>US Units:</strong> BMI = 703 x weight (lbs) / [height (in)]²</li>
                  </ul>

                  <h3 className="text-xl font-bold text-slate-800">Limitations of BMI</h3>
                  <p>
                    While BMI is a useful screening tool, it does not directly measure body fat. Some people, such as muscular athletes, may have a high BMI but very little body fat. Conversely, older people and others who have lost muscle may have a "normal" BMI but high body fat.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BMIPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BMIPageContent />
    </Suspense>
  );
}
