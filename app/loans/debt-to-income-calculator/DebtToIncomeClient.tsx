'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function DebtToIncomeClient() {
  const [grossIncome, setGrossIncome] = useState<number>(6000);
  const [rentMortgage, setRentMortgage] = useState<number>(1500);
  const [autoLoans, setAutoLoans] = useState<number>(400);
  const [creditCards, setCreditCards] = useState<number>(200);
  const [studentLoans, setStudentLoans] = useState<number>(300);
  const [otherDebt, setOtherDebt] = useState<number>(0);
  const [proposedNewDebt, setProposedNewDebt] = useState<number>(0);

  const calculateDTI = () => {
    const totalCurrentDebt = rentMortgage + autoLoans + creditCards + studentLoans + otherDebt;
    const totalFutureDebt = totalCurrentDebt + proposedNewDebt;

    let currentDTI = 0;
    let futureDTI = 0;
    let maxDebt43 = 0;
    let remainingBorrowingPower = 0;

    if (grossIncome > 0) {
      currentDTI = (totalCurrentDebt / grossIncome) * 100;
      futureDTI = (totalFutureDebt / grossIncome) * 100;
      maxDebt43 = grossIncome * 0.43;
      remainingBorrowingPower = Math.max(0, maxDebt43 - totalCurrentDebt);
    }

    const getStatus = (dti: number) => {
      if (dti <= 36) return { text: 'Good', color: 'text-green-600' };
      if (dti <= 43) return { text: 'Fair (Borderline)', color: 'text-yellow-600' };
      if (dti <= 50) return { text: 'High Risk', color: 'text-orange-600' };
      return { text: 'Very High Risk', color: 'text-red-600' };
    };

    const currentStatus = getStatus(currentDTI);
    const futureStatus = getStatus(futureDTI);

    return {
      totalCurrentDebt,
      totalFutureDebt,
      currentDTI,
      futureDTI,
      currentStatus,
      futureStatus,
      maxDebt43,
      remainingBorrowingPower
    };
  };

  const results = calculateDTI();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Income & Monthly Debts</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="grossIncome"
              label="Gross Monthly Income ($ before taxes)"
              value={grossIncome}
              onChange={(val) => setGrossIncome(Number(val))}
              min={1}
              step={100}
            />
            
            <div className="pt-4 border-t border-slate-100">
              <h3 className="font-semibold text-slate-700 mb-4">Current Monthly Debt Payments</h3>
              <div className="space-y-4">
                <CalculatorInput
                  id="rentMortgage"
                  label="Rent or Current Mortgage ($)"
                  value={rentMortgage}
                  onChange={(val) => setRentMortgage(Number(val))}
                  min={0}
                  step={50}
                />
                <CalculatorInput
                  id="autoLoans"
                  label="Auto Loans ($)"
                  value={autoLoans}
                  onChange={(val) => setAutoLoans(Number(val))}
                  min={0}
                  step={50}
                />
                <CalculatorInput
                  id="creditCards"
                  label="Credit Cards (Minimum Payments $)"
                  value={creditCards}
                  onChange={(val) => setCreditCards(Number(val))}
                  min={0}
                  step={25}
                />
                <CalculatorInput
                  id="studentLoans"
                  label="Student Loans ($)"
                  value={studentLoans}
                  onChange={(val) => setStudentLoans(Number(val))}
                  min={0}
                  step={50}
                />
                <CalculatorInput
                  id="otherDebt"
                  label="Other Debts (Personal loans, etc. $)"
                  value={otherDebt}
                  onChange={(val) => setOtherDebt(Number(val))}
                  min={0}
                  step={50}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="font-semibold text-slate-700 mb-4">Proposed New Debt (Optional)</h3>
              <CalculatorInput
                id="proposedNewDebt"
                label="Expected New Loan Payment ($)"
                value={proposedNewDebt}
                onChange={(val) => setProposedNewDebt(Number(val))}
                min={0}
                step={50}
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            
            <ResultCard
              title="Current DTI Ratio"
              value={`${results.currentDTI.toFixed(1)}%`}
              description={<span className={results.currentStatus.color}>{results.currentStatus.text}</span>}
              highlight
            />

            {proposedNewDebt > 0 && (
              <ResultCard
                title="Future DTI Ratio"
                value={`${results.futureDTI.toFixed(1)}%`}
                description={<span className={results.futureStatus.color}>With new proposed debt: {results.futureStatus.text}</span>}
              />
            )}
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Total Current Debt</span>
                <span className="font-semibold text-slate-900">${results.totalCurrentDebt.toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Maximum Allowed Debt (43%)</span>
                <span className="font-semibold text-slate-900">${results.maxDebt43.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 border-t pt-2 mt-2">
                <span>Remaining Borrowing Power</span>
                <span className="font-semibold text-blue-600">${results.remainingBorrowingPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}/mo</span>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Results</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you to take to a lender.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" className="flex-1 px-3 py-2 rounded border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition-colors">Send</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
