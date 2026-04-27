import { useState, useEffect, useMemo } from 'react';
import { calculateMortgage, calculateAmortizationSchedule, MortgageInputs } from '@/lib/mortgage-utils';

const DEFAULTS = {
  homePrice: 400000,
  downPaymentPercent: 20,
  downPaymentAmount: 80000,
  loanTerm: 30,
  interestRate: 6.5,
  propertyTaxYearly: 4800,
  homeInsuranceYearly: 1200,
  hoaFeesMonthly: 0
};

export function useMortgageCalculator() {
  // State
  const [homePrice, setHomePrice] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hp = new URLSearchParams(window.location.search).get('hp');
      return hp ? Number(hp) : DEFAULTS.homePrice;
    }
    return DEFAULTS.homePrice;
  });
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const dpp = new URLSearchParams(window.location.search).get('dpp');
      return dpp ? Number(dpp) : DEFAULTS.downPaymentPercent;
    }
    return DEFAULTS.downPaymentPercent;
  });
  const [downPaymentAmount, setDownPaymentAmount] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const dpa = new URLSearchParams(window.location.search).get('dpa');
      return dpa ? Number(dpa) : DEFAULTS.downPaymentAmount;
    }
    return DEFAULTS.downPaymentAmount;
  });
  const [loanTerm, setLoanTerm] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const lt = new URLSearchParams(window.location.search).get('lt');
      return lt ? Number(lt) : DEFAULTS.loanTerm;
    }
    return DEFAULTS.loanTerm;
  });
  const [interestRate, setInterestRate] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const ir = new URLSearchParams(window.location.search).get('ir');
      return ir ? Number(ir) : DEFAULTS.interestRate;
    }
    return DEFAULTS.interestRate;
  });
  const [propertyTaxYearly, setPropertyTaxYearly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const pty = new URLSearchParams(window.location.search).get('pty');
      return pty ? Number(pty) : DEFAULTS.propertyTaxYearly;
    }
    return DEFAULTS.propertyTaxYearly;
  });
  const [homeInsuranceYearly, setHomeInsuranceYearly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hiy = new URLSearchParams(window.location.search).get('hiy');
      return hiy ? Number(hiy) : DEFAULTS.homeInsuranceYearly;
    }
    return DEFAULTS.homeInsuranceYearly;
  });
  const [hoaFeesMonthly, setHoaFeesMonthly] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const hfm = new URLSearchParams(window.location.search).get('hfm');
      return hfm ? Number(hfm) : DEFAULTS.hoaFeesMonthly;
    }
    return DEFAULTS.hoaFeesMonthly;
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
    const isDefault = 
      homePrice === DEFAULTS.homePrice &&
      downPaymentPercent === DEFAULTS.downPaymentPercent &&
      downPaymentAmount === DEFAULTS.downPaymentAmount &&
      loanTerm === DEFAULTS.loanTerm &&
      interestRate === DEFAULTS.interestRate &&
      propertyTaxYearly === DEFAULTS.propertyTaxYearly &&
      homeInsuranceYearly === DEFAULTS.homeInsuranceYearly &&
      hoaFeesMonthly === DEFAULTS.hoaFeesMonthly;

    const hasParams = window.location.search.length > 0;

    // Only sync if NOT default OR if there are already params to update
    if (!isDefault || hasParams) {
      if (isDefault) {
        // Clear params if we returned to defaults
        window.history.replaceState({}, '', window.location.pathname);
      } else {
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
      }
    }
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
    setHomePrice(DEFAULTS.homePrice);
    setDownPaymentPercent(DEFAULTS.downPaymentPercent);
    setDownPaymentAmount(DEFAULTS.downPaymentAmount);
    setInterestRate(DEFAULTS.interestRate);
    setLoanTerm(DEFAULTS.loanTerm);
    setPropertyTaxYearly(DEFAULTS.propertyTaxYearly);
    setHomeInsuranceYearly(DEFAULTS.homeInsuranceYearly);
    setHoaFeesMonthly(DEFAULTS.hoaFeesMonthly);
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
