import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type Resource = {
  title: string;
  description: string;
  href: string;
};

const defaultResources: Resource[] = [
  { title: 'Mortgage calculator', description: 'Explore your monthly home payment.', href: '/loans/mortgage-calculator' },
  { title: 'Retirement calculator', description: 'Explore your long-term savings goals.', href: '/investing/retirement-calculator' },
  { title: 'Compound interest', description: 'See how savings could grow over time.', href: '/investing/compound-interest-calculator' },
];

export default function BlogResources({ resources = defaultResources }: { resources?: Resource[] }) {
  return (
    <section aria-labelledby="blog-resources-title" className="rounded-2xl border border-slate-200 bg-white p-5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Explore SmartTools</p>
      <h2 id="blog-resources-title" className="text-lg font-bold text-slate-900">Put your reading into practice</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">Try a calculator to explore the numbers behind your next decision.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
        {resources.map(resource => (
          <Link key={resource.href} href={resource.href} className="group rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900">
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
