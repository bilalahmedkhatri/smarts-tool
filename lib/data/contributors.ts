export interface ContributorWork {
  title: string;
  href: string;
  category: string;
  publishDate: string;
  excerpt: string;
  badge?: string;
}

export interface AuditedCalculator {
  title: string;
  href: string;
  status: string;
  score: string;
  notes: string;
}

export interface Contributor {
  slug: string;
  name: string;
  handle: string;
  badge: string;
  isGuest: boolean;
  role: string;
  location: string;
  bio: string;
  avatar: string;
  tags: string[];
  socials: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    emailDesk?: string;
  };
  stats: {
    publishedGuides: number;
    auditedCalculators: number;
    benchmarksVerified: number;
    averageRating: string;
    tenure: string;
  };
  works: ContributorWork[];
  auditedTools: AuditedCalculator[];
}

export const CONTRIBUTORS: Contributor[] = [
  {
    slug: 'ania-dmitri',
    name: 'Ania Dmitri',
    handle: '@ania.dmitri_dev',
    badge: 'CONTRIBUTOR & GUEST WRITER',
    isGuest: true,
    role: 'Frontend Engineer & Financial UI Systems Developer',
    location: 'Warsaw, Poland',
    bio: 'Frontend engineer specializing in financial component architecture, Tailwind design systems, and Next.js App Router performance. Focuses on high-accuracy client-side calculator algorithms and accessible editorial-grade UI across desktop and mobile devices.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/ania-dmitri-e771c7b882b08cf7.png',
    tags: [
      'REACT ARCHITECTURE',
      'TAILWIND CSS V4',
      'NEXT.JS APP ROUTER',
      'FINANCIAL UI SYSTEMS',
      'CLIENT-SIDE CALCS',
      'PERFORMANCE OPTIMIZATION'
    ],
    socials: {
      twitter: 'https://x.com',
      github: 'https://github.com',
      emailDesk: 'mailto:merceralexrusskie@gmail.com?subject=Inquiry%20for%20Ania%20Dmitri',
    },
    stats: {
      publishedGuides: 4,
      auditedCalculators: 12,
      benchmarksVerified: 28,
      averageRating: '9.8 / 10',
      tenure: '8 Months',
    },
    works: [
      {
        title: 'Mortgage Calculator Estimate Your Monthly Home Payments',
        href: '/loans/mortgage-calculator',
        category: 'Mortgage & Home Lending',
        publishDate: '2026-10-30',
        excerpt: 'Estimate monthly mortgage payments, understand interest rates vs property taxes, and budget for closing costs.',
        badge: 'Featured Guide',
      },
      {
        title: 'Mortgage Refinance Break-Even and Rate Reduction Guide',
        href: '/loans/refinance-calculator',
        category: 'Lending & Refinance',
        publishDate: '2026-10-30',
        excerpt: 'Step-by-step framework to anticipate expenses, evaluate closing costs, and identify the exact break-even month.',
        badge: 'Verified',
      },
    ],
    auditedTools: [
      {
        title: 'Mortgage Calculator',
        href: '/loans/mortgage-calculator',
        status: 'Audited & Verified',
        score: '10 / 10',
        notes: 'PITI formula verified against 2026 state tax thresholds and PMI schedules.',
      },
      {
        title: 'Mortgage Refinance Calculator',
        href: '/loans/refinance-calculator',
        status: 'Audited & Verified',
        score: '9.8 / 10',
        notes: 'Break-even formula validated against rolling 36-month and 60-month amortization models.',
      },
      {
        title: 'Compound Interest Calculator',
        href: '/investing/compound-interest-calculator',
        status: 'Audited & Verified',
        score: '9.9 / 10',
        notes: 'Daily, monthly, quarterly, and annual compounding frequencies checked for precision.',
      },
    ],
  },
  {
    slug: 'bilal-ahmed',
    name: 'Bilal Ahmed',
    handle: '@bilalahmed_dev',
    badge: 'TECHNICAL ARCHITECT & LEAD',
    isGuest: false,
    role: 'Lead Technical Architect & Systems Engineer',
    location: 'Islamabad, Pakistan',
    bio: 'Full-stack lead architect building high-performance financial calculation suites, reactive state synchronization, and SEO/AEO/GEO generative discovery pipelines.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/bilal-ahmed-0d29ae8b1d0c176a.jpeg',
    tags: [
      'FULL-STACK ARCHITECTURE',
      'TYPESCRIPT',
      'PERFORMANCE ENGINEERING',
      'AEO / GEO OPTIMIZATION',
      'DATABASE KERNEL'
    ],
    socials: {
      twitter: 'https://x.com/bilalahmed_dev',
      github: 'https://github.com/bilalahmedkhatri',
      emailDesk: 'mailto:merceralexrusskie@gmail.com?subject=Inquiry%20for%20Bilal%20Ahmed',
    },
    stats: {
      publishedGuides: 12,
      auditedCalculators: 25,
      benchmarksVerified: 54,
      averageRating: '9.9 / 10',
      tenure: '2 Years',
    },
    works: [
      {
        title: 'Building Modern Financial Calculation Engines in Next.js',
        href: '/tax/income-tax-calculator',
        category: 'Engineering & Architecture',
        publishDate: '2026-11-15',
        excerpt: 'How client-side computation eliminates server bottlenecks and delivers instant financial insights.',
        badge: 'Core Architecture',
      },
    ],
    auditedTools: [
      {
        title: 'Salary Tax Calculator 2026',
        href: '/tax/income-tax-calculator',
        status: 'Engine Lead',
        score: '10 / 10',
        notes: 'Automated 2026 federal brackets and state marginal deduction pipeline.',
      },
      {
        title: 'Paycheck Calculator',
        href: '/tax/paycheck-calculator',
        status: 'Engine Lead',
        score: '9.9 / 10',
        notes: 'FICA cap thresholds and biweekly payroll deduction math verification.',
      },
    ],
  },
  {
    slug: 'ashaaz-ahmed',
    name: 'Ashaaz Ahmed',
    handle: '@ashaaz_finance',
    badge: 'SENIOR FINANCIAL STRATEGIST',
    isGuest: false,
    role: 'Financial Advisor & Content Strategist',
    location: 'London, UK',
    bio: 'Dedicated financial strategist specializing in consumer lending analysis, mortgage interest mitigation, tax-advantaged investing (FIRE), and household wealth building.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/ashaaz-ahmed-0d2b17e1638b4a4b.png',
    tags: [
      'MORTGAGE LENDING',
      'TAX STRATEGY',
      'DEBT RESTRUCTURING',
      'FIRE MOVEMENT',
      'RETIREMENT PLANNING'
    ],
    socials: {
      twitter: 'https://x.com',
      linkedin: 'https://linkedin.com',
      emailDesk: 'mailto:ashaaz@e-sahulat.com',
    },
    stats: {
      publishedGuides: 9,
      auditedCalculators: 18,
      benchmarksVerified: 42,
      averageRating: '9.7 / 10',
      tenure: '1.5 Years',
    },
    works: [
      {
        title: 'How to Get Pre-Approved for a Home Loan: 2026 Process & Underwriting Timeline',
        href: '/en/blog/how-to-get-pre-approved-for-a-home-loan',
        category: 'Home Financing',
        publishDate: '2026-02-15',
        excerpt: 'Complete guide to getting pre-approved for a home loan, credit score tiers, DTI rules, and what happens when an underwriter issues conditional loan approval.',
        badge: 'Staff Guide',
      },
      {
        title: 'Debt-to-Income Ratio Thresholds for Home Financing',
        href: '/loans/debt-to-income-calculator',
        category: 'Home Financing',
        publishDate: '2026-10-30',
        excerpt: 'Comprehensive deep dive into borrowing limits, down payments, and front-end vs back-end DTI burdens.',
        badge: 'Staff Guide',
      },
    ],
    auditedTools: [
      {
        title: 'Debt-to-Income (DTI) Calculator',
        href: '/loans/debt-to-income-calculator',
        status: 'Verified',
        score: '10 / 10',
        notes: 'Front-end 28% and back-end 36%/43% conforming thresholds confirmed.',
      },
      {
        title: 'Retirement Calculator',
        href: '/investing/retirement-calculator',
        status: 'Verified',
        score: '9.8 / 10',
        notes: '4% safe withdrawal rule and inflation adjustments audited.',
      },
    ],
  },
  {
    slug: 'alexander-john',
    name: 'Alexander John',
    handle: '@alexander_credit',
    badge: 'CONTRIBUTOR & GUEST WRITER',
    isGuest: true,
    role: 'Consumer Credit & Auto Lending Analyst',
    location: 'Chicago, USA',
    bio: 'Financial research analyst specializing in credit score distribution, subprime auto loan underwriting, and vehicle depreciation modeling.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/alexander-john-9000a7ed897503e9.png',
    tags: [
      'AUTO FINANCING',
      'SUBPRIME CREDIT',
      'CREDIT RESTORATION',
      'DEALER NEGOTIATION'
    ],
    socials: {
      twitter: 'https://x.com',
      emailDesk: 'mailto:merceralexrusskie@gmail.com?subject=Inquiry%20for%20Alexander%20John',
    },
    stats: {
      publishedGuides: 3,
      auditedCalculators: 8,
      benchmarksVerified: 19,
      averageRating: '9.5 / 10',
      tenure: '5 Months',
    },
    works: [
      {
        title: 'Can I Get a Car Loan After Bankruptcy or With a 500 Credit Score? (2026 Rules)',
        href: '/en/blog/can-i-get-a-car-loan-after-bankruptcy',
        category: 'Auto Loans',
        publishDate: '2026-02-18',
        excerpt: 'Learn how to get a car loan after Chapter 7 or 13 bankruptcy, qualifying with a 500 credit score, pre-approvals without credit score harm, and repo rules.',
        badge: 'Featured Guide',
      },
      {
        title: 'Can I Trade in a Car With a Loan? Refinancing, Negative Equity & Removing Cosigners',
        href: '/en/blog/can-i-trade-in-a-car-with-a-loan',
        category: 'Auto Loans',
        publishDate: '2026-02-20',
        excerpt: 'Discover how to trade in a car with an existing auto loan, handle negative equity, get a cosigner off the loan, and avoid 96-month financing traps.',
        badge: 'Contributor Guide',
      },
      {
        title: 'Navigating Subprime Auto Financing in 2026',
        href: '/loans/611-credit-score-auto-loan-calculator',
        category: 'Auto Loans',
        publishDate: '2026-11-01',
        excerpt: 'How fair and poor credit borrowers can avoid double-digit interest traps when buying a car.',
        badge: 'Contributor Guide',
      },
    ],
    auditedTools: [
      {
        title: '611 Credit Score Auto Loan Calculator',
        href: '/loans/611-credit-score-auto-loan-calculator',
        status: 'Audited & Verified',
        score: '9.6 / 10',
        notes: 'Verified against current 2026 subprime auto APR spreads.',
      },
      {
        title: 'Auto Loan Calculator',
        href: '/loans/auto-loan-calculator',
        status: 'Audited & Verified',
        score: '9.8 / 10',
        notes: 'Sales tax and trade-in deduction logic verified.',
      },
    ],
  },
  {
    slug: 'elena-rostova',
    name: 'Elena Rostova',
    handle: '@elena_tax',
    badge: 'GUEST CONTRIBUTOR & TAX SPECIALIST',
    isGuest: true,
    role: 'Tax Strategy Analyst & CPA Associate',
    location: 'Toronto, Canada',
    bio: 'Specialist in capital gains tax modeling, cryptocurrency asset distributions, and pre-tax retirement deduction optimization for growth portfolios.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/elena-rostova-3502aec7a8299de9.png',
    tags: [
      'CAPITAL GAINS',
      'CRYPTO TAXATION',
      '401(K) DEDUCTIONS',
      'DIVIDEND HARVESTING'
    ],
    socials: {
      twitter: 'https://x.com',
      linkedin: 'https://linkedin.com',
      emailDesk: 'mailto:merceralexrusskie@gmail.com?subject=Inquiry%20for%20Elena%20Rostova',
    },
    stats: {
      publishedGuides: 5,
      auditedCalculators: 11,
      benchmarksVerified: 24,
      averageRating: '9.7 / 10',
      tenure: '7 Months',
    },
    works: [
      {
        title: 'Capital Gains Tax Strategies for Stock and Crypto Investors',
        href: '/tax/capital-gains-tax-calculator',
        category: 'Tax Strategy',
        publishDate: '2026-10-25',
        excerpt: 'Maximizing after-tax returns by understanding qualified dividends and holding periods.',
        badge: 'Contributor Guide',
      },
    ],
    auditedTools: [
      {
        title: 'Capital Gains Tax Calculator',
        href: '/tax/capital-gains-tax-calculator',
        status: 'Audited & Verified',
        score: '9.9 / 10',
        notes: 'Federal capital gains brackets (0%, 15%, 20%) verified with NIIT surtax thresholds.',
      },
      {
        title: 'Dividend Calculator',
        href: '/investing/dividend-calculator',
        status: 'Audited & Verified',
        score: '9.7 / 10',
        notes: 'DRIP dividend compounding formula validated against long-term historical returns.',
      },
    ],
  },
  {
    slug: 'david-chen',
    name: 'David Chen',
    handle: '@david_credit',
    badge: 'CONTRIBUTOR & GUEST WRITER',
    isGuest: true,
    role: 'Credit Risk & Debt Payoff Strategist',
    location: 'San Francisco, USA',
    bio: 'Credit industry researcher tracking promotional 0% APR balance transfer fees, revolving utilization scoring models, and accelerated debt avalanche algorithms.',
    avatar: 'https://blogPost001.s3.eu-central-003.backblazeb2.com/blogs/creators/e_sahulat/david-chen-cca0f1b041ee03b0.png',
    tags: [
      'CREDIT UTILIZATION',
      'BALANCE TRANSFERS',
      'DEBT SNOWBALL',
      'FICO 8 & 9 MODELS'
    ],
    socials: {
      twitter: 'https://x.com',
      emailDesk: 'mailto:merceralexrusskie@gmail.com?subject=Inquiry%20for%20David%20Chen',
    },
    stats: {
      publishedGuides: 6,
      auditedCalculators: 14,
      benchmarksVerified: 33,
      averageRating: '9.6 / 10',
      tenure: '9 Months',
    },
    works: [
      {
        title: 'When Is a 0% APR Balance Transfer Card Truly Profitable?',
        href: '/credit/balance-transfer-calculator',
        category: 'Credit Cards',
        publishDate: '2026-11-05',
        excerpt: 'How to calculate upfront transfer fees against interest saved during promotional windows.',
        badge: 'Contributor Guide',
      },
    ],
    auditedTools: [
      {
        title: 'Balance Transfer Calculator',
        href: '/credit/balance-transfer-calculator',
        status: 'Audited & Verified',
        score: '10 / 10',
        notes: 'Calculates net savings after 3-5% transfer fees during 0% APR promotional periods.',
      },
      {
        title: 'Credit Card Payoff Calculator',
        href: '/credit/credit-card-payoff-calculator',
        status: 'Audited & Verified',
        score: '9.8 / 10',
        notes: 'Interest compounding and payoff schedules verified.',
      },
      {
        title: 'Credit Utilization Calculator',
        href: '/credit/credit-utilization-calculator',
        status: 'Audited & Verified',
        score: '9.9 / 10',
        notes: 'Aggregate vs per-card revolving utilization threshold boundaries audited.',
      },
    ],
  },
];

export function getContributorBySlug(slug: string): Contributor | undefined {
  return CONTRIBUTORS.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export function getAllContributors(): Contributor[] {
  return CONTRIBUTORS;
}
