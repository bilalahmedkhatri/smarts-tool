"use client";

import ResponsiveCalculatorLayout from '../../components/ResponsiveCalculatorLayout';
import { useRetirementOpportunityCost } from '../../hooks/useRetirementOpportunityCost';
import { RetirementOpportunityCostSidebar } from './RetirementOpportunityCostSidebar';
import { RetirementOpportunityCostResults } from './RetirementOpportunityCostResults';
import { SettingsProvider } from '../../context/SettingsContext';
import CalculatorHeader from '../../components/common/CalculatorHeader';
import { BarChart3 } from 'lucide-react';

export default function RetirementOpportunityCostPage() {
  const { inputs, results, updateInputs, isLoaded } = useRetirementOpportunityCost();

  if (!isLoaded) {
    return null; // Let the nearest loading.tsx handle initial state
  }

  return (
    <SettingsProvider>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <CalculatorHeader
          title="Retirement Opportunity Cost Calculator"
          description="Compare taking Social Security benefits early and investing them vs. waiting for a larger payout."
          icon={<BarChart3 className="w-8 h-8 text-indigo-600" />}
        />
        
        <ResponsiveCalculatorLayout
          sidebar={
            <RetirementOpportunityCostSidebar 
              inputs={inputs} 
              onUpdate={updateInputs} 
            />
          }
          results={
            <RetirementOpportunityCostResults 
              results={results} 
              inputs={inputs} 
            />
          }
        />
      </div>
    </SettingsProvider>
  );
}
