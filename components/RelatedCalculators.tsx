import Link from 'next/link';

export default function RelatedCalculators() {
  const relatedLinks = [
    { title: 'Mortgage Calculator', href: '/loans/mortgage-calculator' },
    { title: 'Auto Loan Calculator', href: '/loans/auto-loan-calculator' },
    { title: 'Compound Interest Calculator', href: '/investing/compound-interest-calculator' },
    { title: 'Retirement Calculator', href: '/investing/retirement-calculator' },
    { title: 'Credit Card Payoff Calculator', href: '/credit/credit-card-payoff-calculator' },
  ];

  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Related Calculators</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatedLinks.map((link) => (
          <li key={link.href}>
            <Link 
              href={link.href}
              className="block p-4 bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow hover:border-blue-300 text-blue-600 font-medium"
            >
              {link.title} &rarr;
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
