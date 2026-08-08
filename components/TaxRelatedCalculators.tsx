import Link from 'next/link';

interface TaxRelatedCalculatorsProps {
  currentPath: string;
}

export default function TaxRelatedCalculators({ currentPath }: TaxRelatedCalculatorsProps) {
  const allLinks = [
    {
      title: 'Income Tax Calculator',
      href: '/tax/income-tax-calculator',
      description: 'Calculate your federal and state income tax liability for 2026.',
    },
    {
      title: 'Capital Gains Tax Calculator',
      href: '/tax/capital-gains-tax-calculator',
      description: 'Estimate taxes on stock, crypto, and real estate sales.',
    },
    {
      title: 'Paycheck Calculator',
      href: '/tax/paycheck-calculator',
      description: 'Estimate your net salary after federal taxes and FICA deductions.',
    },
  ];

  const relatedLinks = allLinks.filter(link => link.href !== currentPath);

  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Tax Calculators</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatedLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block p-4 bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow hover:border-blue-300 text-blue-600 font-medium group"
            >
              <span className="font-bold text-slate-900 group-hover:text-blue-600">{link.title}</span>
              <p className="text-sm text-slate-500 mt-1">{link.description}</p>
              <span className="inline-block mt-2 text-xs font-semibold text-blue-600">
                Use this calculator &rarr;
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
