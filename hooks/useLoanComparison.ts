"use client";

import { useState, useCallback } from 'react';
import { LoanScenario, calculateLoan } from '../lib/loan-utils';

const INITIAL_SCENARIOS: LoanScenario[] = [
  { id: 'A', amount: 0, interestRate: 0, termYears: 0, fees: 0 },
  { id: 'B', amount: 0, interestRate: 0, termYears: 0, fees: 0 },
];

const NEXT_ID = () => String.fromCharCode(65 + Math.floor(Math.random() * 26));

export function useLoanComparison() {
  const [loans, setLoans] = useState<LoanScenario[]>(INITIAL_SCENARIOS);

  const updateScenario = useCallback((id: string, updates: Partial<LoanScenario>) => {
    setLoans(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  }, []);

  const addScenario = useCallback(() => {
    setLoans(prev => [...prev, { id: NEXT_ID(), amount: 0, interestRate: 0, termYears: 0, fees: 0 }]);
  }, []);

  const removeScenario = useCallback((id: string) => {
    setLoans(prev => prev.filter(l => l.id !== id));
  }, []);

  const results = loans.map(calculateLoan);
  const bestResult = results.length > 0
    ? results.reduce((best, r) => r.totalCost < best.totalCost ? r : best)
    : null;

  return {
    loans,
    results,
    bestResult,
    updateScenario,
    addScenario,
    removeScenario,
    canRemove: loans.length > 2,
    isLoaded: true,
  };
}
