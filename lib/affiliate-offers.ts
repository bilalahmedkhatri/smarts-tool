export interface AffiliateOffer {
  name: string;
  url: string;
  apr: string;
  description: string;
  type: 'loan' | 'card' | 'refi' | 'brokerage' | 'bank';
}

export const OFFERS: Record<string, AffiliateOffer[]> = {
  'debt-consolidation': [
    {
      name: 'SoFi Personal Loan',
      url: 'https://www.sofi.com/personal-loan',
      apr: 'From 6.99% APR',
      description: 'Check your rate in minutes with no commitment. Consolidate high-interest debt into one monthly payment.',
      type: 'loan',
    },
    {
      name: 'Citi Balance Transfer',
      url: 'https://www.citi.com/balance-transfer',
      apr: '0% APR for 21 months',
      description: 'Transfer existing balances and pay 0% intro APR for 21 months. No annual fee.',
      type: 'card',
    },
    {
      name: 'Discover Personal Loan',
      url: 'https://www.discover.com/personal-loans/',
      apr: 'From 7.99% APR',
      description: 'Fixed rates, no fees, and funds sent as fast as next business day.',
      type: 'loan',
    },
  ],

  'mortgage': [
    {
      name: 'Better Mortgage',
      url: 'https://better.com',
      apr: 'From 5.875% APR',
      description: 'Online mortgage lender with no lender fees. Get pre-approved in minutes.',
      type: 'loan',
    },
    {
      name: 'Rocket Mortgage',
      url: 'https://www.rocketmortgage.com/',
      apr: 'From 6.125% APR',
      description: 'America\'s largest mortgage lender. 100% online application process.',
      type: 'loan',
    },
  ],

  'refinance': [
    {
      name: 'Rocket Mortgage Refinance',
      url: 'https://www.rocketmortgage.com/refinance',
      apr: 'From 5.875% APR',
      description: 'See if refinancing could lower your monthly payment. Check rates online.',
      type: 'refi',
    },
    // Temporarily disabled due to 403 bot-block in crawl audit:
    // {
    //   name: 'Better Mortgage Refinance',
    //   url: 'https://better.com/refinance',
    //   apr: 'From 5.75% APR',
    //   description: 'No lender fees, no origination fees. Close up to 2 weeks faster.',
    //   type: 'refi',
    // },
  ],

  'personal-loan': [
    {
      name: 'SoFi Personal Loan',
      url: 'https://www.sofi.com/personal-loan',
      apr: 'From 6.99% APR',
      description: 'Fixed rates from 6.99% APR. No fees required. Same-day funding available.',
      type: 'loan',
    },
    {
      name: 'LightStream',
      url: 'https://lightstream.com/',
      apr: 'From 7.49% APR',
      description: 'Low rates for well-qualified borrowers. No fees, same-day funding.',
      type: 'loan',
    },
  ],

  'credit-card': [
    {
      name: 'Chase Sapphire Preferred',
      url: 'https://creditcards.chase.com',
      apr: 'From 21.49% APR',
      description: 'Earn 60,000 bonus points. $95 annual fee waived first year.',
      type: 'card',
    },
    {
      name: 'Citi Double Cash',
      url: 'https://www.citi.com/credit-cards',
      apr: 'From 18.74% APR',
      description: 'Earn 2% cash back on every purchase. No annual fee.',
      type: 'card',
    },
  ],

  'balance-transfer': [
    {
      name: 'Citi Balance Transfer',
      url: 'https://www.citi.com/balance-transfer',
      apr: '0% APR for 21 months',
      description: '0% intro APR for 21 months on balance transfers. No annual fee.',
      type: 'card',
    },
    {
      name: 'Chase Slate Edge',
      url: 'https://creditcards.chase.com',
      apr: '0% APR for 18 months',
      description: '0% intro APR for first 18 months. No balance transfer fee if done within 60 days.',
      type: 'card',
    },
  ],

  'retirement': [
    {
      name: 'Fidelity IRA',
      url: 'https://www.fidelity.com/ira',
      apr: 'No account fees',
      description: 'Open a Roth or Traditional IRA with no account fees and no minimums.',
      type: 'brokerage',
    },
    {
      name: 'Vanguard IRA',
      url: 'https://vanguard.com/ira',
      apr: 'Low expense ratios',
      description: 'Low-cost index funds and ETFs for retirement investing.',
      type: 'brokerage',
    },
  ],

  'roth-ira': [
    {
      name: 'Fidelity Roth IRA',
      url: 'https://www.fidelity.com/roth-ira',
      apr: 'No account fees',
      description: 'Open a Roth IRA with no fees, no minimums. Tax-free growth and withdrawals.',
      type: 'brokerage',
    },
  ],

  'investing': [
    {
      name: 'Fidelity Investments',
      url: 'https://www.fidelity.com/',
      apr: 'No commission trades',
      description: 'Commission-free stock and ETF trades. Research tools and retirement planning.',
      type: 'brokerage',
    },
    {
      name: 'Charles Schwab',
      url: 'https://www.schwab.com/',
      apr: 'No commission trades',
      description: '$0 commission trades. Powerful trading platforms and 24/7 support.',
      type: 'brokerage',
    },
  ],

  '401k': [
    {
      name: 'Fidelity 401(k)',
      url: 'https://www.fidelity.com/401k',
      apr: 'No account fees',
      description: 'Roll over your old 401(k) into a low-fee IRA with no account minimums.',
      type: 'brokerage',
    },
  ],

  'auto-loan': [
    {
      name: 'Capital One Auto Finance',
      url: 'https://www.capitalone.com/cars/auto-financing/',
      apr: 'From 5.99% APR',
      description: 'Pre-qualify for auto financing with no impact to your credit score.',
      type: 'loan',
    },
    {
      name: 'Bank of America Auto Loan',
      url: 'https://www.bankofamerica.com/auto-loans/',
      apr: 'From 6.49% APR',
      description: 'Competitive rates for new and used car purchases. Preferred Rewards members save even more.',
      type: 'loan',
    },
  ],

  'student-loan': [
    {
      name: 'SoFi Student Loans',
      url: 'https://www.sofi.com/student-loans',
      apr: 'From 4.99% APR',
      description: 'Refinance student loans with no fees. Flexible repayment terms and rate discounts for autopay.',
      type: 'loan',
    },
    {
      name: 'Earnest Student Loans',
      url: 'https://www.earnest.com/',
      apr: 'From 4.74% APR',
      description: 'Customizable repayment terms. Skip one payment a year with no penalty.',
      type: 'loan',
    },
  ],

  'credit-score': [
    {
      name: 'Credit Karma',
      url: 'https://www.creditkarma.com/',
      apr: 'Free credit monitoring',
      description: 'Check your credit score for free. Get personalized recommendations for loans and cards.',
      type: 'bank',
    },
    {
      name: 'Experian Boost',
      url: 'https://www.experian.com/credit/score-boost/',
      apr: 'Free to use',
      description: 'Boost your credit score by adding rent, utility, and phone payments to your credit history.',
      type: 'bank',
    },
  ],
};
