'use client';

import React, { useState } from 'react';
import CalculatorInput from '@/components/common/CalculatorInput';
import ResultCard from '@/components/common/ResultCard';

export default function BalanceTransferClient() {
  const [balance, setBalance] = useState<number>(5000);
  const [currentAPR, setCurrentAPR] = useState<number>(19.99);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(200);
  
  const [transferFeePercent, setTransferFeePercent] = useState<number>(3);
  const [promoAPR, setPromoAPR] = useState<number>(0);
  const [promoMonths, setPromoMonths] = useState<number>(18);
  const [postPromoAPR, setPostPromoAPR] = useState<number>(22.99);

  const calculateTransfer = () => {
    // Current Card Calculation
    const currentMonthlyRate = currentAPR / 100 / 12;
    let currentInterestPaid = 0;
    let currentMonths = 0;
    let remainingCurrent = balance;

    if (monthlyPayment <= remainingCurrent * currentMonthlyRate) {
      currentMonths = -1; // Never pays off
    } else {
      while (remainingCurrent > 0 && currentMonths < 600) {
        currentMonths++;
        const interest = remainingCurrent * currentMonthlyRate;
        currentInterestPaid += interest;
        remainingCurrent += interest - monthlyPayment;
      }
    }

    // New Card Calculation
    const transferFeeAmount = balance * (transferFeePercent / 100);
    let remainingNew = balance + transferFeeAmount;
    let newInterestPaid = 0;
    let newMonths = 0;
    const postPromoMonthlyRate = postPromoAPR / 100 / 12;
    const promoMonthlyRate = promoAPR / 100 / 12;

    if (monthlyPayment <= remainingNew * promoMonthlyRate) {
      newMonths = -1; // Will never pay off even under promo
    } else {
      while (remainingNew > 0 && newMonths < 600) {
        newMonths++;
        const rate = newMonths <= promoMonths ? promoMonthlyRate : postPromoMonthlyRate;
        const interest = remainingNew * rate;
        
        // Prevent infinite loop if post-promo rate is too high
        if (newMonths > promoMonths && monthlyPayment <= remainingNew * rate) {
            newMonths = -1;
            break;
        }

        newInterestPaid += interest;
        remainingNew += interest - monthlyPayment;
      }
    }

    const currentTotalCost = currentMonths === -1 ? Infinity : currentInterestPaid;
    const newTotalCost = newMonths === -1 ? Infinity : newInterestPaid + transferFeeAmount;
    
    let savings = 0;
    if (currentTotalCost !== Infinity && newTotalCost !== Infinity) {
        savings = currentTotalCost - newTotalCost;
    } else if (currentTotalCost === Infinity && newTotalCost !== Infinity) {
        savings = Infinity; // Infinite savings
    } else {
        savings = 0; // Neither pays off
    }

    return {
      savings,
      transferFeeAmount,
      currentInterestPaid,
      newInterestPaid,
      currentMonths,
      newMonths
    };
  };

  const results = calculateTransfer();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="p-6 lg:col-span-7 bg-white">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Current Credit Card</h2>
          <div className="space-y-4 mb-8">
            <CalculatorInput
              id="balance"
              label="Current Balance ($)"
              value={balance}
              onChange={(val) => setBalance(Number(val))}
              min={0}
              step={100}
            />
            <CalculatorInput
              id="currentAPR"
              label="Current Interest Rate (APR %)"
              value={currentAPR}
              onChange={(val) => setCurrentAPR(Number(val))}
              min={0}
              step={0.1}
            />
            <CalculatorInput
              id="monthlyPayment"
              label="Expected Monthly Payment ($)"
              value={monthlyPayment}
              onChange={(val) => setMonthlyPayment(Number(val))}
              min={0}
              step={10}
            />
          </div>

          <h2 className="text-xl font-bold text-slate-800 mb-6 border-t pt-6">New Balance Transfer Offer</h2>
          <div className="space-y-4">
            <CalculatorInput
              id="transferFeePercent"
              label="Balance Transfer Fee (%)"
              value={transferFeePercent}
              onChange={(val) => setTransferFeePercent(Number(val))}
              min={0}
              step={1}
            />
            <CalculatorInput
              id="promoAPR"
              label="Promotional APR (%)"
              value={promoAPR}
              onChange={(val) => setPromoAPR(Number(val))}
              min={0}
              step={0.1}
            />
            <CalculatorInput
              id="promoMonths"
              label="Promotional Period (Months)"
              value={promoMonths}
              onChange={(val) => setPromoMonths(Number(val))}
              min={0}
              step={1}
            />
            <CalculatorInput
              id="postPromoAPR"
              label="Post-Promo APR (%)"
              value={postPromoAPR}
              onChange={(val) => setPostPromoAPR(Number(val))}
              min={0}
              step={0.1}
            />
          </div>
        </div>

        <div className="bg-slate-50 p-6 lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200">
          <div className="sticky top-6 space-y-4">
            <ResultCard
              title="Estimated Savings"
              value={results.savings === Infinity ? 'Infinite' : `$${Math.max(0, results.savings).toFixed(2)}`}
              description={results.savings > 0 ? "You save money by transferring." : "A balance transfer will cost you more."}
              highlight
            />
            
            <div className="bg-white p-4 rounded-lg border border-slate-200 mt-4 space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>Transfer Fee Cost</span>
                <span className="font-semibold text-red-600">${results.transferFeeAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ResultCard
                title="Current Card"
                value={results.currentMonths === -1 ? 'Never pays off' : `${results.currentMonths} months`}
                description={`$${results.currentInterestPaid.toFixed(0)} interest`}
              />
              <ResultCard
                title="New Card"
                value={results.newMonths === -1 ? 'Never pays off' : `${results.newMonths} months`}
                description={`$${results.newInterestPaid.toFixed(0)} interest`}
              />
            </div>

            <div className="mt-8 bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-2">Save Your Calculation</h3>
              <p className="text-sm text-blue-800 mb-4">Get these results emailed to you to compare later.</p>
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
