"use client";

import { LoanComparisonResult } from '../../lib/loan-utils';
import ScenarioCard from './components/ScenarioCard';
import SavingsSummary from './components/SavingsSummary';

interface ComparisonResultsProps {
  resultsA: LoanComparisonResult;
  resultsB: LoanComparisonResult;
  diff: {
    monthly: number;
    total: number;
    interest: number;
  };
}

export function ComparisonResults({ resultsA, resultsB, diff }: ComparisonResultsProps) {
  const winner = resultsA.totalCost < resultsB.totalCost ? 'A' : 'B';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ScenarioCard
          id="A"
          results={resultsA}
          isWinner={winner === 'A'}
          accentColor="bg-indigo-600"
          bgColor="bg-indigo-50/30"
          borderColor="border-indigo-600"
        />

        <ScenarioCard
          id="B"
          results={resultsB}
          isWinner={winner === 'B'}
          accentColor="bg-emerald-500"
          bgColor="bg-emerald-50/30"
          borderColor="border-emerald-500"
        />
      </div>

      <SavingsSummary 
        monthly={diff.monthly} 
        interest={diff.interest} 
        total={diff.total} 
      />
    </div>
  );
}
