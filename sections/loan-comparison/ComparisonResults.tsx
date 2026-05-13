"use client";

import { LoanComparisonResult } from '../../lib/loan-utils';
import ScenarioCard from './components/ScenarioCard';
import SavingsSummary from './components/SavingsSummary';

const COLORS = [
  { accent: 'bg-indigo-600', bg: 'bg-indigo-50/30', border: 'border-indigo-600' },
  { accent: 'bg-emerald-500', bg: 'bg-emerald-50/30', border: 'border-emerald-500' },
  { accent: 'bg-amber-500', bg: 'bg-amber-50/30', border: 'border-amber-500' },
  { accent: 'bg-rose-500', bg: 'bg-rose-50/30', border: 'border-rose-500' },
  { accent: 'bg-cyan-500', bg: 'bg-cyan-50/30', border: 'border-cyan-500' },
  { accent: 'bg-violet-500', bg: 'bg-violet-50/30', border: 'border-violet-500' },
];

interface ComparisonResultsProps {
  results: LoanComparisonResult[];
  ids: string[];
  bestResult: LoanComparisonResult | null;
}

export function ComparisonResults({ results, ids, bestResult }: ComparisonResultsProps) {
  const sorted = [...results].sort((a, b) => a.totalCost - b.totalCost);
  const rankMap = new Map<number, number>();
  sorted.forEach((r, i) => rankMap.set(r.totalCost, i + 1));

  const bestTotalCost = bestResult?.totalCost ?? 0;
  const worstTotalCost = results.length > 0
    ? Math.max(...results.map(r => r.totalCost))
    : 0;
  const bestId = bestResult && results.indexOf(bestResult) >= 0
    ? ids[results.indexOf(bestResult)]
    : '';

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {results.map((r, i) => (
          <ScenarioCard
            key={ids[i]}
            id={ids[i]}
            results={r}
            isWinner={bestResult === r}
            rank={rankMap.get(r.totalCost) ?? 99}
            accentColor={COLORS[i % COLORS.length].accent}
            bgColor={COLORS[i % COLORS.length].bg}
            borderColor={COLORS[i % COLORS.length].border}
          />
        ))}
      </div>

      <SavingsSummary
        bestTotalCost={bestTotalCost}
        worstTotalCost={worstTotalCost}
        bestId={bestId}
      />
    </div>
  );
}
