export interface TaxInputs {
  grossSalary: number;
  filingStatus: 'single' | 'married';
  state: string;
  preTaxDeductions: number;
}

export interface TaxOutputs {
  grossSalary: number;
  federalTax: number;
  stateTax: number;
  ficaTax: number;
  netPay: number;
  monthlyNetPay: number;
  effectiveTaxRate: number;
  totalTax: number;
}

const FEDERAL_BRACKETS_2025 = {
  single: [
    { limit: 11925, rate: 0.10 },
    { limit: 48475, rate: 0.12 },
    { limit: 103350, rate: 0.22 },
    { limit: 197300, rate: 0.24 },
    { limit: 250525, rate: 0.32 },
    { limit: 626350, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
  married: [
    { limit: 23850, rate: 0.10 },
    { limit: 96950, rate: 0.12 },
    { limit: 206700, rate: 0.22 },
    { limit: 394600, rate: 0.24 },
    { limit: 501050, rate: 0.32 },
    { limit: 751600, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ],
};

const STANDARD_DEDUCTION_2025 = {
  single: 15750,
  married: 31500,
};

// Simplified FICA (Social Security 6.2% up to $176,100, Medicare 1.45%)
const FICA_SOCIAL_SECURITY_RATE = 0.062;
const FICA_SOCIAL_SECURITY_LIMIT_2025 = 176100;
const FICA_MEDICARE_RATE = 0.0145;

export function calculateTax(inputs: TaxInputs): TaxOutputs {
  const { grossSalary, filingStatus, preTaxDeductions } = inputs;

  const taxableIncome = Math.max(0, grossSalary - STANDARD_DEDUCTION_2025[filingStatus] - preTaxDeductions);
  
  // Federal Tax Calculation
  let federalTax = 0;
  let remainingTaxable = taxableIncome;
  let previousLimit = 0;
  
  const brackets = FEDERAL_BRACKETS_2025[filingStatus];
  
  for (const bracket of brackets) {
    const amountInBracket = Math.min(remainingTaxable, bracket.limit - previousLimit);
    if (amountInBracket <= 0) break;
    
    federalTax += amountInBracket * bracket.rate;
    remainingTaxable -= amountInBracket;
    previousLimit = bracket.limit;
  }

  // FICA Tax Calculation
  const socialSecurityTax = Math.min(grossSalary, FICA_SOCIAL_SECURITY_LIMIT_2025) * FICA_SOCIAL_SECURITY_RATE;
  const medicareTax = grossSalary * FICA_MEDICARE_RATE;
  const ficaTax = socialSecurityTax + medicareTax;

  // Simplified State Tax (using a rough average for now, or 0 for no-tax states)
  const noTaxStates = ['Alaska', 'Florida', 'Nevada', 'South Dakota', 'Tennessee', 'Texas', 'Washington', 'Wyoming', 'New Hampshire'];
  let stateTax = 0;
  if (!noTaxStates.includes(inputs.state)) {
    // Rough estimate of 5% state tax for others
    stateTax = taxableIncome * 0.05;
  }

  const totalTax = federalTax + ficaTax + stateTax;
  const netPay = grossSalary - totalTax - preTaxDeductions;
  
  return {
    grossSalary,
    federalTax,
    stateTax,
    ficaTax,
    netPay,
    monthlyNetPay: netPay / 12,
    effectiveTaxRate: grossSalary > 0 ? (totalTax / grossSalary) * 100 : 0,
    totalTax,
  };
}
