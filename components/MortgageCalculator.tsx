'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { calculateMortgage, calculateAmortizationSchedule, MortgageInputs } from '@/lib/mortgage-utils';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, AreaChart, Area } from 'recharts';
import { ChevronDown, ChevronUp, DollarSign, Percent, Info, Copy, RotateCcw, Table } from 'lucide-react';

// Formatters
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export default function MortgageCalculator() {
  // State
  const [homePrice, setHomePrice] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hp = new URLSearchParams(window.location.search).get('hp');
      return hp ? Number(hp) : 400000;
    }
    return 400000;
  });
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const dpp = new URLSearchParams(window.location.search).get('dpp');
      return dpp ? Number(dpp) : 20;
    }
    return 20;
  });
  const [downPaymentAmount, setDownPaymentAmount] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const dpa = new URLSearchParams(window.location.search).get('dpa');
      return dpa ? Number(dpa) : 80000;
    }
    return 80000;
  });
  const [loanTerm, setLoanTerm] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const lt = new URLSearchParams(window.location.search).get('lt');
      return lt ? Number(lt) : 30;
    }
    return 30;
  });
  const [interestRate, setInterestRate] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const ir = new URLSearchParams(window.location.search).get('ir');
      return ir ? Number(ir) : 6.5;
    }
    return 6.5;
  });
  const [propertyTaxYearly, setPropertyTaxYearly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const pty = new URLSearchParams(window.location.search).get('pty');
      return pty ? Number(pty) : 4800;
    }
    return 4800;
  });
  const [homeInsuranceYearly, setHomeInsuranceYearly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hiy = new URLSearchParams(window.location.search).get('hiy');
      return hiy ? Number(hiy) : 1200;
    }
    return 1200;
  });
  const [hoaFeesMonthly, setHoaFeesMonthly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hfm = new URLSearchParams(window.location.search).get('hfm');
      return hfm ? Number(hfm) : 0;
    }
    return 0;
  });
  const [showAdvanced, setShowAdvanced] = useState<boolean>(true);
  const [showTable, setShowTable] = useState<boolean>(false);

  // Validation Logic
  const errors = useMemo(() => {
    const newErrors: Record<string, string> = {};

    if (homePrice <= 0) newErrors.homePrice = 'Home price must be greater than 0';
    if (downPaymentAmount < 0) newErrors.downPayment = 'Down payment cannot be negative';
    if (downPaymentAmount > homePrice) newErrors.downPayment = 'Down payment cannot exceed home price';
    if (downPaymentPercent < 0 || downPaymentPercent > 100) newErrors.downPaymentPercent = 'Percent must be between 0 and 100';
    if (interestRate < 0 || interestRate > 100) newErrors.interestRate = 'Rate must be between 0 and 100';
    if (loanTerm <= 0) newErrors.loanTerm = 'Loan term must be at least 1 year';
    if (loanTerm > 100) newErrors.loanTerm = 'Loan term cannot exceed 100 years';
    if (propertyTaxYearly < 0) newErrors.propertyTaxYearly = 'Tax cannot be negative';
    if (homeInsuranceYearly < 0) newErrors.homeInsuranceYearly = 'Insurance cannot be negative';
    if (hoaFeesMonthly < 0) newErrors.hoaFeesMonthly = 'HOA fees cannot be negative';

    return newErrors;
  }, [homePrice, downPaymentAmount, downPaymentPercent, loanTerm, interestRate, propertyTaxYearly, homeInsuranceYearly, hoaFeesMonthly]);

  // URL Sync
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('hp', homePrice.toString());
    params.set('dpp', downPaymentPercent.toString());
    params.set('dpa', downPaymentAmount.toString());
    params.set('lt', loanTerm.toString());
    params.set('ir', interestRate.toString());
    params.set('pty', propertyTaxYearly.toString());
    params.set('hiy', homeInsuranceYearly.toString());
    params.set('hfm', hoaFeesMonthly.toString());
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newUrl);
  }, [homePrice, downPaymentPercent, downPaymentAmount, loanTerm, interestRate, propertyTaxYearly, homeInsuranceYearly, hoaFeesMonthly]);

  // Sync down payment amount/percent
  const handleHomePriceChange = (val: number) => {
    setHomePrice(val);
    setDownPaymentAmount((val * downPaymentPercent) / 100);
  };

  const handleDownPaymentAmountChange = (val: number) => {
    setDownPaymentAmount(val);
    if (homePrice > 0) {
      setDownPaymentPercent(parseFloat(((val / homePrice) * 100).toFixed(2)));
    }
  };

  const handleDownPaymentPercentChange = (val: number) => {
    setDownPaymentPercent(val);
    setDownPaymentAmount((homePrice * val) / 100);
  };

  // Calculate outputs
  const inputs = useMemo<MortgageInputs>(() => ({
    homePrice,
    downPayment: downPaymentAmount,
    loanTermYears: loanTerm,
    interestRate,
    propertyTaxYearly,
    homeInsuranceYearly,
    hoaFeesMonthly,
  }), [homePrice, downPaymentAmount, loanTerm, interestRate, propertyTaxYearly, homeInsuranceYearly, hoaFeesMonthly]);

  const outputs = useMemo(() => calculateMortgage(inputs), [inputs]);
  const schedule = useMemo(() => calculateAmortizationSchedule(inputs), [inputs]);

  // Chart Data
  const pieData = [
    { name: 'Principal & Interest', value: outputs.principalAndInterest, color: '#2563eb' },
    { name: 'Property Tax', value: outputs.propertyTaxMonthly, color: '#818cf8' },
    { name: 'Home Insurance', value: outputs.homeInsuranceMonthly, color: '#7dd3fc' },
    { name: 'HOA Fees', value: outputs.hoaFeesMonthly, color: '#e2e8f0' },
  ].filter((d) => d.value > 0);

  // Amortization (Yearly summary for the chart)
  const yearlySchedule = useMemo(() => {
    const yearly = [];
    const groupedByYear = schedule.reduce((acc, row) => {
      if (!acc[row.year]) {
        acc[row.year] = { year: row.year, balance: row.balance, totalInterest: row.totalInterest, principalPaid: 0 };
      }
      acc[row.year].balance = row.balance; // get last balance of the year
      acc[row.year].totalInterest = row.totalInterest; // get total interest up to this year
      acc[row.year].principalPaid += row.principal;
      return acc;
    }, {} as Record<number, any>);

    let cumulativePrincipal = 0;
    for (const year in groupedByYear) {
      cumulativePrincipal += groupedByYear[year].principalPaid;
      yearly.push({
        year: groupedByYear[year].year,
        balance: Math.round(groupedByYear[year].balance),
        totalInterest: Math.round(groupedByYear[year].totalInterest),
        principalPaid: Math.round(cumulativePrincipal),
      });
    }
    return yearly;
  }, [schedule]);

  return (
    <div className="w-full flex flex-col lg:grid lg:grid-cols-12 gap-0 border-b border-slate-200">
      {/* Left Sidebar: Inputs */}
      <aside className="lg:col-span-4 bg-white border-r border-slate-200 p-6 sm:p-8 flex flex-col gap-6 shadow-xl z-10 lg:sticky lg:top-0 lg:h-[calc(100vh-73px)] lg:overflow-y-auto">
        <div>
          <h2 className="text-lg font-bold text-slate-800 mb-1">Loan Parameters</h2>
          <p className="text-xs text-slate-500 font-medium">Adjust values to estimate your payments</p>
        </div>

        <div className="space-y-5">
          {/* Home Price */}
          <div className="space-y-1.5">
            <label htmlFor="homePrice" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Home Price</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
              <input
                type="number"
                id="homePrice"
                value={homePrice || ''}
                onChange={(e) => handleHomePriceChange(parseFloat(e.target.value) || 0)}
                className={`w-full pl-7 pr-4 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                  errors.homePrice ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                }`}
              />
            </div>
            {errors.homePrice && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.homePrice}</p>}
          </div>

          {/* Down Payment */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Down Payment</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
                <input
                  type="number"
                  value={downPaymentAmount === 0 && downPaymentPercent === 0 ? '' : downPaymentAmount}
                  onChange={(e) => handleDownPaymentAmountChange(parseFloat(e.target.value) || 0)}
                  className={`w-full pl-7 pr-4 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                    errors.downPayment ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                  }`}
                />
              </div>
              {errors.downPayment && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.downPayment}</p>}
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Percent</label>
              <div className="relative">
                <input
                  type="number"
                  value={downPaymentPercent === 0 && downPaymentAmount === 0 ? '' : downPaymentPercent}
                  onChange={(e) => handleDownPaymentPercentChange(parseFloat(e.target.value) || 0)}
                  className={`w-full pr-8 pl-3 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 text-right ${
                    errors.downPaymentPercent ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                  }`}
                />
                <span className="absolute right-3 top-2.5 text-slate-400 font-medium">%</span>
              </div>
              {errors.downPaymentPercent && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.downPaymentPercent}</p>}
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-1.5">
            <label htmlFor="interestRate" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Interest Rate (%)</label>
            <div className="relative">
              <input
                type="number"
                id="interestRate"
                step="0.01"
                min="0"
                max="100"
                value={interestRate || ''}
                onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                className={`w-full pr-8 pl-3 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                  errors.interestRate ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                }`}
              />
              <span className="absolute right-3 top-2.5 text-slate-400 font-medium">%</span>
            </div>
            {errors.interestRate ? (
              <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.interestRate}</p>
            ) : (
              <p className="text-[10px] text-slate-400 font-medium tracking-wide">Enter a value between 0 and 100</p>
            )}
          </div>

          {/* Loan Term */}
          <div className="space-y-1.5 pt-1">
            <label htmlFor="loanTerm" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Loan Term (Years)</label>
            <div className="relative">
              <input
                type="number"
                id="loanTerm"
                min="1"
                max="100"
                value={loanTerm || ''}
                onChange={(e) => setLoanTerm(parseInt(e.target.value) || 0)}
                className={`w-full pr-14 pl-3 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                  errors.loanTerm ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                }`}
              />
               <span className="absolute right-3 top-2.5 text-slate-400 font-medium">Years</span>
            </div>
            {errors.loanTerm && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.loanTerm}</p>}
          </div>
          
          <hr className="border-slate-200 my-5" />

          {/* Advanced Options Toggle */}
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center text-[10px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest w-full justify-between"
          >
            {showAdvanced ? 'Hide Additional Costs' : 'Include Taxes & Insurance'}
            {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {/* Advanced Costs */}
          {showAdvanced && (
            <div className="space-y-4 pt-2 animate-in slide-in-from-top-2 fade-in duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider block truncate">Prop. Tax (Yr)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
                    <input
                      type="number"
                      value={propertyTaxYearly}
                      onChange={(e) => setPropertyTaxYearly(parseFloat(e.target.value) || 0)}
                      className={`w-full pl-7 pr-3 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                        errors.propertyTaxYearly ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                      }`}
                    />
                  </div>
                  {errors.propertyTaxYearly && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.propertyTaxYearly}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider block truncate">Home Ins. (Yr)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
                    <input
                      type="number"
                      value={homeInsuranceYearly}
                      onChange={(e) => setHomeInsuranceYearly(parseFloat(e.target.value) || 0)}
                      className={`w-full pl-7 pr-3 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                        errors.homeInsuranceYearly ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                      }`}
                    />
                  </div>
                  {errors.homeInsuranceYearly && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.homeInsuranceYearly}</p>}
                </div>
              </div>
              <div className="space-y-1.5 pt-1">
                <label className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider block">HOA Fees (Monthly)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 font-medium">$</span>
                  <input
                    type="number"
                    value={hoaFeesMonthly === 0 ? '' : hoaFeesMonthly}
                    onChange={(e) => setHoaFeesMonthly(parseFloat(e.target.value) || 0)}
                    className={`w-full pl-7 pr-4 py-2 border rounded focus:ring-2 outline-none font-medium text-slate-900 ${
                      errors.hoaFeesMonthly ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-blue-500'
                    }`}
                  />
                </div>
                {errors.hoaFeesMonthly && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-tight">{errors.hoaFeesMonthly}</p>}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={() => {
              setHomePrice(400000);
              setDownPaymentPercent(20);
              setInterestRate(6.5);
              setLoanTerm(30);
              setPropertyTaxYearly(4800);
              setHomeInsuranceYearly(1200);
              setHoaFeesMonthly(0);
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-slate-200 rounded text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors uppercase tracking-widest"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Calculation link copied to clipboard!');
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 border border-slate-200 rounded text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors uppercase tracking-widest"
          >
            <Copy className="w-3 h-3" />
            Copy Link
          </button>
        </div>

        <div className="mt-auto p-4 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-500 leading-relaxed italic">
            *Calculations based on standard amortization schedules. For informational purposes only.
          </p>
        </div>
      </aside>

      {/* Center/Right Area: Results */}
      <section className="lg:col-span-8 p-6 lg:p-10 flex flex-col gap-8 bg-slate-50 overflow-hidden">
        
        {/* Main Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 shrink-0">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">Monthly Payment</p>
              <h3 className="text-3xl lg:text-4xl font-black text-slate-800 tracking-tight">{formatCurrency(outputs.totalMonthlyPayment)}</h3>
            </div>
            <p className="text-xs text-emerald-600 font-bold mt-4 tracking-wide uppercase">Estimated</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">Loan Amount</p>
              <h3 className="text-3xl lg:text-4xl font-black text-slate-800 tracking-tight">{formatCurrency(outputs.totalPrincipal)}</h3>
            </div>
            <p className="text-xs text-slate-400 font-bold mt-4 tracking-wide uppercase">Principal balance</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">Total Payoff</p>
              <h3 className="text-3xl lg:text-4xl font-black text-slate-800 tracking-tight">{formatCurrency(outputs.totalCost)}</h3>
            </div>
            <p className="text-xs text-slate-400 font-bold mt-4 tracking-wide uppercase">Over {loanTerm} years</p>
          </div>
        </div>

        {/* Breakdown & Visuals */}
        <div className="flex-1 flex flex-col xl:grid xl:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* Payment Breakdown List */}
          <div className="bg-white p-6 lg:p-8 rounded-2xl border border-slate-200 flex flex-col gap-4 shadow-sm h-full justify-center">
            <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-3 mb-2">Payment Breakdown</h4>
            
            {pieData.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-sm font-medium">
                <div className="flex items-center gap-3 text-slate-700">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span>{item.name}</span>
                </div>
                <span className={`font-bold ${item.name === 'HOA Fees' ? 'text-slate-400' : 'text-slate-800'}`}>{formatCurrency(item.value)}</span>
              </div>
            ))}
            
            <div className="mt-4 pt-5 border-t border-slate-100 flex justify-between items-center">
              <span className="text-lg font-black text-slate-900 tracking-tight">Monthly Total</span>
              <span className="text-xl font-black text-blue-600">{formatCurrency(outputs.totalMonthlyPayment)}</span>
            </div>
          </div>

          {/* Visualizations Placeholder / Content */}
          <div className="flex flex-col gap-6">
            <div className="bg-white px-8 py-10 rounded-2xl border border-slate-200 flex flex-col items-center justify-center relative shadow-sm h-full">
              <div className="w-[180px] h-[180px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={68}
                      outerRadius={90}
                      paddingAngle={3}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={4}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => formatCurrency(Number(value))}
                      contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontWeight: 500 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">P&I</span>
                  <span className="text-3xl font-black text-slate-800 mt-0.5">{Math.round((outputs.principalAndInterest / outputs.totalMonthlyPayment) * 100) || 0}%</span>
                </div>
              </div>
              <p className="mt-8 text-[10px] font-bold text-slate-400 tracking-widest uppercase">Cost Distribution</p>
            </div>
          
            {/* Call to action card */}
            <div className="bg-blue-600 p-6 sm:p-8 rounded-2xl text-white relative overflow-hidden shadow-lg border border-blue-500/50">
               <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
               <div className="absolute -left-10 top-0 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
               <h5 className="font-extrabold text-xl leading-tight mb-2 tracking-tight relative z-10">Ready to lock in a rate?</h5>
               <p className="text-sm text-blue-100/90 mb-5 relative z-10 font-medium leading-relaxed max-w-[90%]">Lenders are competing for your business. Get your personalized quotes in 2 minutes.</p>
               <button className="bg-white text-blue-600 px-6 py-2.5 rounded shadow-lg shadow-blue-900/20 hover:bg-slate-50 transition-colors relative z-10 w-full sm:w-auto font-bold text-sm tracking-wide">
                 See My Rates &rarr;
               </button>
            </div>
          </div>

        </div>

        {/* Amortization Chart Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mt-2">
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-5">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 mb-1.5 tracking-tight">Amortization Schedule</h2>
              <p className="text-xs text-slate-500 font-medium">Principal vs Interest over {loanTerm} years</p>
            </div>
            <div className="text-left sm:text-right bg-slate-50 border border-slate-100 rounded-lg px-4 py-2">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Total Interest</span>
               <span className="text-xl font-black text-rose-500 tracking-tight">{formatCurrency(outputs.totalInterest)}</span>
            </div>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={yearlySchedule}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value >= 1000 ? (value / 1000) + 'k' : value}`}
                  dx={-10}
                />
                <Tooltip 
                  formatter={(value: any) => formatCurrency(Number(value))}
                  labelFormatter={(label) => `Year: ${label}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontSize: '13px', fontWeight: 600 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  name="Remaining Balance" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorBalance)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="totalInterest" 
                  name="Cumulative Interest" 
                  stroke="#f43f5e" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorInterest)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Amortization Table Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mt-2">
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 mb-1 tracking-tight">Yearly Breakdown</h2>
              <p className="text-xs text-slate-500 font-medium">Detailed principal and interest paydown</p>
            </div>
            <button
              onClick={() => setShowTable(!showTable)}
              className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest"
            >
              <Table className="w-4 h-4" />
              {showTable ? 'Hide Table' : 'Show Table'}
            </button>
          </div>

          {showTable && (
            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Year</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Principal Paid</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Interest Paid</th>
                    <th className="px-4 py-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {yearlySchedule.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 font-bold text-slate-700">{row.year}</td>
                      <td className="px-4 py-3 text-slate-600 font-medium">{formatCurrency(row.principalPaid)}</td>
                      <td className="px-4 py-3 text-slate-600 font-medium">{formatCurrency(row.totalInterest)}</td>
                      <td className="px-4 py-3 font-bold text-blue-600">{formatCurrency(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </section>
    </div>
  );
}
