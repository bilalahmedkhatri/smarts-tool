import { useState, useEffect, useMemo } from 'react';
import { calculateMortgage, calculateAmortizationSchedule, MortgageInputs } from '@/lib/mortgage-utils';

export function useMortgageCalculator() {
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

  // Handlers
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

  const resetInputs = () => {
    setHomePrice(400000);
    setDownPaymentPercent(20);
    setInterestRate(6.5);
    setLoanTerm(30);
    setPropertyTaxYearly(4800);
    setHomeInsuranceYearly(1200);
    setHoaFeesMonthly(0);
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

  return {
    homePrice,
    downPaymentPercent,
    downPaymentAmount,
    loanTerm,
    interestRate,
    propertyTaxYearly,
    homeInsuranceYearly,
    hoaFeesMonthly,
    errors,
    outputs,
    schedule,
    setInterestRate,
    setLoanTerm,
    setPropertyTaxYearly,
    setHomeInsuranceYearly,
    setHoaFeesMonthly,
    handleHomePriceChange,
    handleDownPaymentAmountChange,
    handleDownPaymentPercentChange,
    resetInputs
  };
}
