import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export type Resource = {
  title: string;
  description: string;
  href: string;
};

const categoryResourcesMap: Record<string, Resource[]> = {
  loans: [
    { title: 'Mortgage Calculator', description: 'Calculate monthly home payments with taxes and insurance.', href: '/loans/mortgage-calculator' },
    { title: 'Refinance Calculator', description: 'See your break-even point and monthly savings.', href: '/loans/refinance-calculator' },
    { title: 'Debt-to-Income (DTI)', description: 'Check your debt ratio before applying for loans.', href: '/loans/debt-to-income-calculator' },
  ],
  mortgage: [
    { title: 'Mortgage Calculator', description: 'Calculate monthly home payments with taxes and insurance.', href: '/loans/mortgage-calculator' },
    { title: 'Refinance Calculator', description: 'See your break-even point and monthly savings.', href: '/loans/refinance-calculator' },
    { title: 'Loan Comparison', description: 'Compare 15 vs 30-year terms or different offers.', href: '/loans/loan-comparison' },
  ],
  tax: [
    { title: 'Salary Tax Calculator', description: 'Estimate federal and state income tax liability.', href: '/tax/income-tax-calculator' },
    { title: 'Paycheck Calculator', description: 'Calculate take-home pay after withholdings.', href: '/tax/paycheck-calculator' },
    { title: '401(k) Calculator', description: 'Reduce taxable income with pre-tax contributions.', href: '/investing/401k-calculator' },
  ],
  investing: [
    { title: 'Compound Interest', description: 'See how savings could grow over time.', href: '/investing/compound-interest-calculator' },
    { title: 'Retirement Calculator', description: 'Explore your long-term savings and nest egg goals.', href: '/investing/retirement-calculator' },
    { title: 'Dividend Calculator', description: 'Model compounding with dividend reinvestment (DRIP).', href: '/investing/dividend-calculator' },
  ],
  credit: [
    { title: 'Credit Card Payoff', description: 'Calculate payoff timeline and save on interest.', href: '/credit/credit-card-payoff-calculator' },
    { title: 'Balance Transfer', description: 'Estimate interest savings with 0% APR promo cards.', href: '/credit/balance-transfer-calculator' },
    { title: 'Credit Utilization', description: 'Track card utilization to improve your credit score.', href: '/credit/credit-utilization-calculator' },
  ],
};

const defaultResources: Resource[] = [
  { title: 'Mortgage Calculator', description: 'Explore your monthly home payment.', href: '/loans/mortgage-calculator' },
  { title: 'Retirement Calculator', description: 'Explore your long-term savings goals.', href: '/investing/retirement-calculator' },
  { title: 'Compound Interest', description: 'See how savings could grow over time.', href: '/investing/compound-interest-calculator' },
];

function resolveResources(category?: string | null): Resource[] {
  if (!category) return defaultResources;
  const lower = category.toLowerCase();
  for (const [key, items] of Object.entries(categoryResourcesMap)) {
    if (lower.includes(key)) return items;
  }
  return defaultResources;
}

export default function BlogResources({
  resources,
  category,
}: {
  resources?: Resource[];
  category?: string | null;
}) {
  const activeResources = resources || resolveResources(category);

  return (
    <section aria-labelledby="blog-resources-title" className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Explore SmartTools</p>
      <h2 id="blog-resources-title" className="text-lg font-bold text-slate-900">Put your reading into practice</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">Try a calculator to explore the numbers behind your next decision.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
        {activeResources.map(resource => (
          <Link
            key={resource.href}
            href={resource.href}
            className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <span className="flex items-start justify-between gap-2 text-sm font-semibold text-slate-900">
              {resource.title}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-slate-900" />
            </span>
            <span className="mt-2 block text-xs leading-relaxed text-slate-500">{resource.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
