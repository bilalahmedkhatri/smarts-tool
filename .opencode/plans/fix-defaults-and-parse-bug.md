# Fix Default Values and URL Parse Bug

## Changes across 4 hook files

### 1. `hooks/useRetirementCalculator.ts`

**Replace DEFAULT_INPUTS** (lines 7-14):
```ts
const DEFAULT_INPUTS: RetirementInputs = {
  currentAge: 0,
  retirementAge: 0,
  currentSavings: 0,
  monthlyContribution: 0,
  annualReturn: 0,
  inflationRate: 0,
};
```

**Replace useEffect** (lines 24-45):
```ts
  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };

    const newInputs: RetirementInputs = {
      currentAge: get('ca', DEFAULT_INPUTS.currentAge),
      retirementAge: get('ra', DEFAULT_INPUTS.retirementAge),
      currentSavings: get('s', DEFAULT_INPUTS.currentSavings),
      monthlyContribution: get('c', DEFAULT_INPUTS.monthlyContribution),
      annualReturn: get('r', DEFAULT_INPUTS.annualReturn),
      inflationRate: get('i', DEFAULT_INPUTS.inflationRate),
    };

    setInputs(newInputs);
    setResults(calculateRetirement(newInputs));
    setIsLoaded(true);
  }, [searchParams]);
```

---

### 2. `hooks/useCompoundInterestCalculator.ts`

**Replace DEFAULT_INPUTS** (lines 12-18):
```ts
const DEFAULT_INPUTS: CompoundInterestInputs = {
  initialInvestment: 0,
  monthlyContribution: 0,
  interestRate: 0,
  years: 0,
  compoundingFrequency: 'monthly',
};
```

**Replace useEffect** (lines 29-43):
```ts
  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };

    const newInputs: CompoundInterestInputs = {
      initialInvestment: get('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: get('mc', DEFAULT_INPUTS.monthlyContribution),
      interestRate: get('ir', DEFAULT_INPUTS.interestRate),
      years: get('y', DEFAULT_INPUTS.years),
      compoundingFrequency: (searchParams.get('cf') as CompoundingFrequency) || DEFAULT_INPUTS.compoundingFrequency,
    };

    setInputs(newInputs);
    setResults(calculateCompoundInterest(newInputs));
    setIsLoaded(true);
  }, [searchParams]);
```

---

### 3. `hooks/useInvestmentCalculator.ts`

**Replace DEFAULT_INPUTS** (lines 7-13):
```ts
const DEFAULT_INPUTS: InvestmentInputs = {
  initialInvestment: 0,
  monthlyContribution: 0,
  years: 0,
  expectedReturn: 0,
  compoundingFrequency: 'monthly',
};
```

**Replace useEffect** (lines 23-37):
```ts
  useEffect(() => {
    const get = (key: string, def: number) => {
      const v = searchParams.get(key);
      return v !== null ? (parseFloat(v) || 0) : def;
    };
    
    const newInputs: InvestmentInputs = {
      initialInvestment: get('ii', DEFAULT_INPUTS.initialInvestment),
      monthlyContribution: get('mc', DEFAULT_INPUTS.monthlyContribution),
      years: get('y', DEFAULT_INPUTS.years),
      expectedReturn: get('er', DEFAULT_INPUTS.expectedReturn),
      compoundingFrequency: (searchParams.get('cf') as 'monthly' | 'annually') || DEFAULT_INPUTS.compoundingFrequency,
    };

    setInputs(newInputs);
    setResults(calculateInvestment(newInputs));
    setIsLoaded(true);
  }, [searchParams]);
```

---

### 4. `hooks/useFour01kCalculator.ts`

**Replace DEFAULT_INPUTS** (lines 24-33):
```ts
const DEFAULT_INPUTS: Four01kInputs = {
  currentAge: 0,
  retirementAge: 0,
  currentBalance: 0,
  annualSalary: 0,
  contributionPercent: 0,
  employerMatchPercent: 0,
  employerMatchLimit: 0,
  annualReturn: 0,
  annualSalaryIncrease: 0,
};
```
