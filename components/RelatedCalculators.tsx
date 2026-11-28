import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';

export interface RelatedLink {
  title: string;
  href: string;
  description: string;
  category?: string;
}

interface RelatedCalculatorsProps {
  currentPath: string;
  customLinks?: RelatedLink[];
  title?: string;
  subtitle?: string;
}

export const CALCULATOR_CLUSTERS: Record<string, RelatedLink[]> = {
  // Mortgage & Home Loans
  '/loans/mortgage-calculator': [
    {
      title: 'Mortgage Refinance Calculator',
      href: '/loans/refinance-calculator',
      description: 'Calculate your break-even timeline and monthly interest savings with new loan terms.',
      category: 'Home Refinancing',
    },
    {
      title: 'Debt-to-Income (DTI) Calculator',
      href: '/loans/debt-to-income-calculator',
      description: 'Estimate your front-end and back-end DTI to verify mortgage pre-approval eligibility.',
      category: 'Loan Approval',
    },
    {
      title: 'Loan Comparison Calculator',
      href: '/loans/loan-comparison',
      description: 'Compare 15-year vs. 30-year terms or competing mortgage offers side-by-side.',
      category: 'Loan Comparison',
    },
  ],
  '/loans/home-equity-loan-calculator': [
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Estimate your primary mortgage PITI payment and full amortization schedule.',
      category: 'Home Lending',
    },
    {
      title: 'Mortgage Refinance Calculator',
      href: '/loans/refinance-calculator',
      description: 'Compare a cash-out refinance break-even timeline against a second mortgage.',
      category: 'Home Refinancing',
    },
    {
      title: 'Debt-to-Income (DTI) Calculator',
      href: '/loans/debt-to-income-calculator',
      description: 'Verify how adding a home equity payment affects your total back-end DTI.',
      category: 'Loan Approval',
    },
  ],
  '/loans/home-loan-approval-calculator': [
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Model exact monthly PITI payments for your target home purchase price.',
      category: 'Home Lending',
    },
    {
      title: 'Debt-to-Income (DTI) Calculator',
      href: '/loans/debt-to-income-calculator',
      description: 'Break down your front-end and back-end debt ratios for underwriting.',
      category: 'Loan Approval',
    },
    {
      title: 'Home Equity Loan Calculator',
      href: '/loans/home-equity-loan-calculator',
      description: 'Calculate LTV borrowing limits and monthly payments for home equity loans.',
      category: 'Home Equity',
    },
  ],
  '/loans/fha-loan-calculator': [
    {
      title: 'VA Home Loan Calculator',
      href: '/loans/va-loan-calculator',
      description: 'Compare 0% down VA loans with $0 monthly PMI and Funding Fee options.',
      category: 'Government Loans',
    },
    {
      title: 'USDA Home Loan Calculator',
      href: '/loans/usda-loan-calculator',
      description: 'Estimate 0% down USDA rural loans with 1% guarantee fee and 0.35% annual fee.',
      category: 'Government Loans',
    },
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Compare FHA against a conventional mortgage with 20% down and no MIP.',
      category: 'Home Lending',
    },
  ],
  '/loans/va-loan-calculator': [
    {
      title: 'FHA Home Loan Calculator',
      href: '/loans/fha-loan-calculator',
      description: 'Compare VA benefits against 3.5% down FHA loans with upfront and monthly MIP.',
      category: 'Government Loans',
    },
    {
      title: 'Home Loan Approval Calculator',
      href: '/loans/home-loan-approval-calculator',
      description: 'Estimate your maximum pre-approved home price based on income and DTI.',
      category: 'Loan Approval',
    },
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Calculate conventional PITI payments and full 30-year amortization.',
      category: 'Home Lending',
    },
  ],
  '/loans/usda-loan-calculator': [
    {
      title: 'FHA Home Loan Calculator',
      href: '/loans/fha-loan-calculator',
      description: 'Compare 0% down USDA rural loans against 3.5% down FHA financing.',
      category: 'Government Loans',
    },
    {
      title: 'VA Home Loan Calculator',
      href: '/loans/va-loan-calculator',
      description: 'Check 0% down VA mortgage payments for eligible military borrowers.',
      category: 'Government Loans',
    },
    {
      title: 'Home Loan Approval Calculator',
      href: '/loans/home-loan-approval-calculator',
      description: 'Estimate your maximum approved home price using 28/36 and 43% DTI rules.',
      category: 'Loan Approval',
    },
  ],
  '/loans/home-improvement-loan-calculator': [
    {
      title: 'Home Equity Loan Calculator',
      href: '/loans/home-equity-loan-calculator',
      description: 'Check your CLTV borrowing limit and fixed-rate monthly home equity payment.',
      category: 'Home Equity',
    },
    {
      title: 'Personal Loan Calculator',
      href: '/loans/personal-loan-calculator',
      description: 'Model an unsecured personal loan for smaller remodeling or repair budgets.',
      category: 'Personal Loans',
    },
    {
      title: 'FHA Home Loan Calculator',
      href: '/loans/fha-loan-calculator',
      description: 'Calculate FHA payments including 1.75% UFMIP and 0.55% annual MIP.',
      category: 'Government Loans',
    },
  ],
  '/loans/refinance-calculator': [
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Estimate baseline monthly home payments with property taxes, insurance, and HOA fees.',
      category: 'Home Lending',
    },
    {
      title: 'Debt-to-Income (DTI) Calculator',
      href: '/loans/debt-to-income-calculator',
      description: 'Check how lowering your monthly payment with refinancing improves your borrowing profile.',
      category: 'Credit & Debt',
    },
    {
      title: 'Loan Comparison Calculator',
      href: '/loans/loan-comparison',
      description: 'Compare your current mortgage terms against multiple new refinancing rate quotes.',
      category: 'Loan Comparison',
    },
  ],
  '/loans/debt-to-income-calculator': [
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Calculate how a new home purchase price fits within lenders 28/36 DTI ratio rule.',
      category: 'Home Lending',
    },
    {
      title: 'Credit Card Payoff Calculator',
      href: '/credit/credit-card-payoff-calculator',
      description: 'Model aggressive payoff plans to lower your monthly debt payments and improve your DTI.',
      category: 'Debt Payoff',
    },
    {
      title: 'Personal Loan Calculator',
      href: '/loans/personal-loan-calculator',
      description: 'Check personal loan monthly payments to assess non-mortgage borrowing capacity.',
      category: 'Personal Loans',
    },
  ],

  // Auto Loans & Credit Score Lending
  '/loans/auto-loan-calculator': [
    {
      title: '611 Credit Score Auto Loan Calculator',
      href: '/loans/611-credit-score-auto-loan-calculator',
      description: 'See estimated rates and monthly payment impacts for fair and subprime credit scores.',
      category: 'Credit-Specific Auto',
    },
    {
      title: 'Loan Calculator by Credit Score',
      href: '/credit/credit-score-loan-calculator',
      description: 'Explore how moving up credit score tiers lowers your interest rate and borrowing costs.',
      category: 'Credit Analysis',
    },
    {
      title: 'Loan Comparison Calculator',
      href: '/loans/loan-comparison',
      description: 'Compare dealership promotional financing against bank and credit union auto loans.',
      category: 'Loan Comparison',
    },
  ],
  '/loans/611-credit-score-auto-loan-calculator': [
    {
      title: 'Auto Loan Calculator',
      href: '/loans/auto-loan-calculator',
      description: 'Calculate comprehensive car payments with trade-in allowance, down payment, and sales tax.',
      category: 'Auto Loans',
    },
    {
      title: 'Credit Utilization Calculator',
      href: '/credit/credit-utilization-calculator',
      description: 'Lower your revolving card balances to lift your credit score prior to loan applications.',
      category: 'Credit Score Boost',
    },
    {
      title: 'Loan Calculator by Credit Score',
      href: '/credit/credit-score-loan-calculator',
      description: 'Benchmark rates across poor, fair, good, and excellent credit profiles.',
      category: 'Credit Analysis',
    },
  ],
  '/credit/credit-score-loan-calculator': [
    {
      title: '611 Credit Score Auto Loan Calculator',
      href: '/loans/611-credit-score-auto-loan-calculator',
      description: 'Detailed vehicle financing breakdown tailored specifically for fair-tier credit.',
      category: 'Auto Loans',
    },
    {
      title: 'Credit Utilization Calculator',
      href: '/credit/credit-utilization-calculator',
      description: 'Optimize your credit utilization percentage to quickly advance into a higher score tier.',
      category: 'Credit Health',
    },
    {
      title: 'Personal Loan Calculator',
      href: '/loans/personal-loan-calculator',
      description: 'Estimate personal loan borrowing costs and payments matching your credit standing.',
      category: 'Personal Loans',
    },
  ],

  // Debt Management & Credit Cards
  '/credit/credit-card-payoff-calculator': [
    {
      title: 'Balance Transfer Calculator',
      href: '/credit/balance-transfer-calculator',
      description: 'See how much interest you can avoid by transferring debt to a 0% APR promo card.',
      category: 'Debt Payoff',
    },
    {
      title: 'Debt Consolidation Calculator',
      href: '/loans/debt-consolidation-calculator',
      description: 'Compare paying cards individually versus rolling balances into one fixed-rate monthly loan.',
      category: 'Debt Consolidation',
    },
    {
      title: 'Credit Utilization Calculator',
      href: '/credit/credit-utilization-calculator',
      description: 'See how each monthly payment drops your utilization ratio and improves your credit score.',
      category: 'Credit Health',
    },
  ],
  '/credit/balance-transfer-calculator': [
    {
      title: 'Credit Card Payoff Calculator',
      href: '/credit/credit-card-payoff-calculator',
      description: 'Calculate your standard payoff timeline and total interest charges without a transfer.',
      category: 'Credit Cards',
    },
    {
      title: 'Debt Consolidation Calculator',
      href: '/loans/debt-consolidation-calculator',
      description: 'Compare 0% APR transfer fee costs against a fixed-rate installment consolidation loan.',
      category: 'Debt Reduction',
    },
    {
      title: 'Credit Utilization Calculator',
      href: '/credit/credit-utilization-calculator',
      description: 'Track how moving balances across accounts affects individual and total credit utilization.',
      category: 'Credit Health',
    },
  ],
  '/credit/credit-utilization-calculator': [
    {
      title: 'Credit Card Payoff Calculator',
      href: '/credit/credit-card-payoff-calculator',
      description: 'Plan payment amounts across cards to strategically reduce your utilization below 30%.',
      category: 'Debt Payoff',
    },
    {
      title: 'Balance Transfer Calculator',
      href: '/credit/balance-transfer-calculator',
      description: 'Model how moving high balances to a single card can optimize your overall ratio.',
      category: 'Credit Cards',
    },
    {
      title: 'Loan Calculator by Credit Score',
      href: '/credit/credit-score-loan-calculator',
      description: 'See how lowering credit utilization unlocks lower interest rates on upcoming loans.',
      category: 'Credit Analysis',
    },
  ],
  '/loans/debt-consolidation-calculator': [
    {
      title: 'Credit Card Payoff Calculator',
      href: '/credit/credit-card-payoff-calculator',
      description: 'Compare your existing multi-card interest costs against a consolidated loan payment.',
      category: 'Debt Payoff',
    },
    {
      title: 'Balance Transfer Calculator',
      href: '/credit/balance-transfer-calculator',
      description: 'Evaluate whether a 0% APR card transfer is cheaper than a fixed personal loan.',
      category: 'Credit Cards',
    },
    {
      title: 'Personal Loan Calculator',
      href: '/loans/personal-loan-calculator',
      description: 'Estimate monthly installments and total interest on unsecured debt consolidation loans.',
      category: 'Personal Loans',
    },
  ],

  // Student Loans
  '/loans/student-loan-calculator': [
    {
      title: 'Student Loan Forgiveness Calculator',
      href: '/loans/student-loan-forgiveness',
      description: 'Estimate qualifying forgiveness amounts under PSLF, IDR, and federal SAVE repayment plans.',
      category: 'Loan Forgiveness',
    },
    {
      title: 'Student Loan Refinance Calculator',
      href: '/loans/student-loan-refinance',
      description: 'Explore potential monthly savings by refinancing private or federal student debt.',
      category: 'Student Refinancing',
    },
    {
      title: 'Debt Consolidation Calculator',
      href: '/loans/debt-consolidation-calculator',
      description: 'Model consolidating student loans alongside other debts into a unified monthly payment.',
      category: 'Debt Management',
    },
  ],
  '/loans/student-loan-forgiveness': [
    {
      title: 'Student Loan Calculator',
      href: '/loans/student-loan-calculator',
      description: 'Calculate standard 10-year repayment costs to weigh against income-driven forgiveness programs.',
      category: 'Student Debt',
    },
    {
      title: 'Student Loan Refinance Calculator',
      href: '/loans/student-loan-refinance',
      description: 'Understand federal forgiveness protections and perks before considering private refinance.',
      category: 'Student Refinancing',
    },
    {
      title: 'Salary Tax Calculator 2025',
      href: '/tax/income-tax-calculator',
      description: 'Calculate your Adjusted Gross Income (AGI) used to set monthly income-driven student payments.',
      category: 'Tax Planning',
    },
  ],
  '/loans/student-loan-refinance': [
    {
      title: 'Student Loan Calculator',
      href: '/loans/student-loan-calculator',
      description: 'Benchmark your current student loan amortization and cumulative interest charges.',
      category: 'Student Debt',
    },
    {
      title: 'Student Loan Forgiveness Calculator',
      href: '/loans/student-loan-forgiveness',
      description: 'Review federal forgiveness benefits you may forfeit before converting to a private lender.',
      category: 'Loan Forgiveness',
    },
    {
      title: 'Loan Comparison Calculator',
      href: '/loans/loan-comparison',
      description: 'Compare competing private student refinance lender interest rates and fixed terms.',
      category: 'Loan Comparison',
    },
  ],

  // Personal Loans & General Comparisons
  '/loans/personal-loan-calculator': [
    {
      title: 'Loan Comparison Calculator',
      href: '/loans/loan-comparison',
      description: 'Compare personal loan terms, interest rates, and total repayment costs side-by-side.',
      category: 'Loan Comparison',
    },
    {
      title: 'Debt Consolidation Calculator',
      href: '/loans/debt-consolidation-calculator',
      description: 'See how using a personal loan can save money when consolidating high-rate revolving cards.',
      category: 'Debt Consolidation',
    },
    {
      title: 'Loan Calculator by Credit Score',
      href: '/credit/credit-score-loan-calculator',
      description: 'Review estimated personal loan interest rate brackets across different credit profiles.',
      category: 'Credit Analysis',
    },
  ],
  '/loans/loan-comparison': [
    {
      title: 'Personal Loan Calculator',
      href: '/loans/personal-loan-calculator',
      description: 'Model individual personal loan amortization, fees, and monthly payment schedules.',
      category: 'Personal Loans',
    },
    {
      title: 'Auto Loan Calculator',
      href: '/loans/auto-loan-calculator',
      description: 'Calculate auto financing costs with trade-in values, taxes, and dealer fees included.',
      category: 'Auto Loans',
    },
    {
      title: 'Mortgage Calculator',
      href: '/loans/mortgage-calculator',
      description: 'Explore full home loan amortization schedules with property tax and insurance estimates.',
      category: 'Home Lending',
    },
  ],

  // Tax Calculators
  '/tax/income-tax-calculator': [
    {
      title: 'Paycheck Calculator',
      href: '/tax/paycheck-calculator',
      description: 'Estimate net take-home salary after federal tax brackets, state taxes, and FICA deductions.',
      category: 'Payroll & Net Pay',
    },
    {
      title: 'Capital Gains Tax Calculator',
      href: '/tax/capital-gains-tax-calculator',
      description: 'Estimate short-term and long-term taxes on stock, cryptocurrency, and real estate sales.',
      category: 'Investment Taxes',
    },
    {
      title: '401k Calculator',
      href: '/investing/401k-calculator',
      description: 'See how increasing pre-tax retirement contributions lowers your taxable income bracket.',
      category: 'Tax-Advantaged Savings',
    },
  ],
  '/tax/capital-gains-tax-calculator': [
    {
      title: 'Salary Tax Calculator 2025',
      href: '/tax/income-tax-calculator',
      description: 'Determine your overall tax bracket and deductions to accurately calculate capital gains rates.',
      category: 'Income Taxes',
    },
    {
      title: 'Dividend Calculator',
      href: '/investing/dividend-calculator',
      description: 'Model dividend income, qualified dividend tax treatment, and reinvestment growth.',
      category: 'Investment Growth',
    },
    {
      title: 'Compound Interest Calculator',
      href: '/investing/compound-interest-calculator',
      description: 'Forecast the long-term compounding growth of your after-tax investment portfolio.',
      category: 'Wealth Building',
    },
  ],
  '/tax/paycheck-calculator': [
    {
      title: 'Salary Tax Calculator 2025',
      href: '/tax/income-tax-calculator',
      description: 'View full federal and state tax liability breakdowns, tax credits, and deduction limits.',
      category: 'Income Taxes',
    },
    {
      title: '401k Calculator',
      href: '/investing/401k-calculator',
      description: 'See how pre-tax retirement deductions affect both your paycheck and long-term wealth.',
      category: 'Retirement Savings',
    },
    {
      title: 'Capital Gains Tax Calculator',
      href: '/tax/capital-gains-tax-calculator',
      description: 'Plan taxes on investment returns and asset liquidations outside regular payroll.',
      category: 'Investment Taxes',
    },
  ],

  // Investing & Retirement
  '/investing/compound-interest-calculator': [
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Project retirement nest egg milestones and sustainable annual withdrawal budgets.',
      category: 'Retirement Planning',
    },
    {
      title: 'Dividend Calculator',
      href: '/investing/dividend-calculator',
      description: 'See how automatic dividend reinvestment (DRIP) accelerates portfolio compounding.',
      category: 'Dividend Growth',
    },
    {
      title: 'Roth IRA Calculator',
      href: '/investing/roth-ira-calculator',
      description: 'Forecast tax-free compound growth with recurring annual Roth IRA contributions.',
      category: 'Tax-Free Investing',
    },
  ],
  '/investing/retirement-calculator': [
    {
      title: '401k Calculator',
      href: '/investing/401k-calculator',
      description: 'Model employer matching contributions, salary growth, and 401(k) balance projections.',
      category: 'Employer Plans',
    },
    {
      title: 'Roth IRA Calculator',
      href: '/investing/roth-ira-calculator',
      description: 'Build tax-free retirement wealth alongside your employer-sponsored retirement plans.',
      category: 'Tax-Free Investing',
    },
    {
      title: 'Retirement Opportunity Cost Calculator',
      href: '/investing/retirement-opportunity-cost-calculator',
      description: 'Analyze claiming Social Security early versus waiting for higher guaranteed benefits.',
      category: 'Social Security',
    },
  ],
  '/investing/401k-calculator': [
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Integrate your 401(k) balance into your complete long-term retirement income strategy.',
      category: 'Retirement Planning',
    },
    {
      title: 'Roth IRA Calculator',
      href: '/investing/roth-ira-calculator',
      description: 'Compare pre-tax 401(k) tax deferrals with tax-free Roth IRA withdrawals in retirement.',
      category: 'Tax-Free Investing',
    },
    {
      title: 'Paycheck Calculator',
      href: '/tax/paycheck-calculator',
      description: 'Calculate the exact impact of changing your 401(k) contribution on your take-home pay.',
      category: 'Payroll & Net Pay',
    },
  ],
  '/investing/roth-ira-calculator': [
    {
      title: '401k Calculator',
      href: '/investing/401k-calculator',
      description: 'Compare 401(k) upfront tax deductions with tax-free withdrawals from a Roth account.',
      category: 'Retirement Savings',
    },
    {
      title: 'Compound Interest Calculator',
      href: '/investing/compound-interest-calculator',
      description: 'Model the compound growth of your annual contributions across multiple time horizons.',
      category: 'Wealth Building',
    },
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Calculate your total required nest egg and sustainable retirement withdrawal timeline.',
      category: 'Retirement Planning',
    },
  ],
  '/investing/dividend-calculator': [
    {
      title: 'Compound Interest Calculator',
      href: '/investing/compound-interest-calculator',
      description: 'Forecast portfolio compound expansion with periodic contributions and steady yields.',
      category: 'Wealth Building',
    },
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Project how dividend cash flows can cover living expenses during your retirement years.',
      category: 'Retirement Planning',
    },
    {
      title: 'Capital Gains Tax Calculator',
      href: '/tax/capital-gains-tax-calculator',
      description: 'Understand qualified dividend tax treatment versus capital asset sales distributions.',
      category: 'Investment Taxes',
    },
  ],
  '/investing/retirement-opportunity-cost-calculator': [
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Estimate your overall retirement income needs and projected savings trajectory.',
      category: 'Retirement Planning',
    },
    {
      title: 'Compound Interest Calculator',
      href: '/investing/compound-interest-calculator',
      description: 'Evaluate how investing funds early creates substantial compound investment returns.',
      category: 'Wealth Building',
    },
    {
      title: 'Credit Card Payoff Calculator',
      href: '/credit/credit-card-payoff-calculator',
      description: 'Eliminate high-interest debt to free up monthly cash flow for retirement investing.',
      category: 'Debt Payoff',
    },
  ],

  // Health
  '/health-tools/bmi': [
    {
      title: 'Paycheck Calculator',
      href: '/tax/paycheck-calculator',
      description: 'Budget for wellness, gym memberships, and healthcare needs with accurate net pay estimates.',
      category: 'Budgeting & Net Pay',
    },
    {
      title: 'Retirement Calculator',
      href: '/investing/retirement-calculator',
      description: 'Plan healthcare and living expenses for a long, healthy, and financially secure retirement.',
      category: 'Retirement Planning',
    },
    {
      title: 'Compound Interest Calculator',
      href: '/investing/compound-interest-calculator',
      description: 'Build a dedicated emergency fund and medical reserve with consistent compound growth.',
      category: 'Financial Security',
    },
  ],
};

const DEFAULT_LINKS: RelatedLink[] = [
  {
    title: 'Mortgage Calculator',
    href: '/loans/mortgage-calculator',
    description: 'Calculate monthly house payments including principal, interest, taxes, and insurance.',
    category: 'Home Lending',
  },
  {
    title: 'Compound Interest Calculator',
    href: '/investing/compound-interest-calculator',
    description: 'See how your savings multiply over time with daily, monthly, and annual compounding.',
    category: 'Wealth Building',
  },
  {
    title: 'Paycheck Calculator',
    href: '/tax/paycheck-calculator',
    description: 'Estimate your take-home pay after federal taxes, state taxes, and FICA withholdings.',
    category: 'Payroll & Net Pay',
  },
];

export default function RelatedCalculators({
  currentPath,
  customLinks,
  title,
  subtitle,
}: RelatedCalculatorsProps) {
  const links = customLinks || CALCULATOR_CLUSTERS[currentPath] || DEFAULT_LINKS.filter(link => link.href !== currentPath);

  if (!links || links.length === 0) return null;

  return (
    <section aria-labelledby="related-calculators-title" className="mt-16 border-t border-slate-200 pt-10">
      <div className="flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-widest text-blue-600">
        <Calculator className="w-4 h-4" />
        <span>Explore Next Steps</span>
      </div>
      <h2 id="related-calculators-title" className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-2">
        {title || 'Related Financial Calculators'}
      </h2>
      <p className="text-slate-500 text-sm max-w-2xl mb-8 leading-relaxed">
        {subtitle || 'Connect your financial planning. Explore these complementary tools to optimize your budget, lower interest costs, and plan your next move.'}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group block p-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {link.category && (
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md mb-3">
                  {link.category}
                </span>
              )}
              <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors leading-snug">
                {link.title}
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {link.description}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
              <span>Use this calculator</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
