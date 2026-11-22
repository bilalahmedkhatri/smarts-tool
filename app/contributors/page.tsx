import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllContributors } from '@/lib/data/contributors';
import { ShieldCheck, Award, ArrowRight, Sparkles, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Editorial Creators & Contributors | SmartTools Financial Review Board',
  description: 'Meet the financial analysts, software architects, and verified guest contributors behind SmartTools calculation engines, tax models, and mortgage guides.',
  keywords: [
    'SmartTools editorial board',
    'financial writers',
    'guest financial contributors',
    'verified finance analysts',
    'calculator auditors',
    'write for us finance',
  ],
  alternates: {
    canonical: '/contributors',
  },
  openGraph: {
    title: 'Editorial Creators & Contributors | SmartTools Financial Review Board',
    description: 'Meet the financial analysts and engineers behind SmartTools calculation models and guides.',
    url: '/contributors',
    type: 'website',
  },
};

export default function ContributorsIndexPage() {
  const contributors = getAllContributors();

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          Verified E-E-A-T Editorial Review Board
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Editorial Staff &amp; Creators
        </h1>
        <p className="text-slate-500 text-base sm:text-lg leading-relaxed font-medium">
          Our financial calculators, tax engines, and guides are written, audited, and peer-reviewed by certified analysts, engineers, and trusted guest contributors.
        </p>
      </div>

      {/* Grid of Contributors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {contributors.map((c) => (
          <article
            key={c.slug}
            className="bg-white rounded-[32px] border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center gap-4 mb-5">
                <img
                  src={c.avatar}
                  alt={c.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-2xl object-cover bg-slate-100 shrink-0 ring-2 ring-slate-100"
                />
                <div className="min-w-0">
                  <h2 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                    <Link href={`/contributors/${c.slug}`}>{c.name}</Link>
                  </h2>
                  <span className="text-xs text-slate-400 font-semibold block truncate">
                    {c.handle}
                  </span>
                  <span
                    className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      c.isGuest
                        ? 'bg-rose-50 text-rose-600 border border-rose-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}
                  >
                    {c.badge}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{c.location}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium line-clamp-3 mb-4">
                {c.bio}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {c.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[9px] font-bold uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">
                {c.stats.publishedGuides} Guides &bull; {c.stats.auditedCalculators} Tools
              </span>
              <Link
                href={`/contributors/${c.slug}`}
                className="text-xs font-black text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                View Profile &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Guest Post Callout */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[32px] p-8 sm:p-12 text-white shadow-xl shadow-blue-200/50 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            <Sparkles className="w-3.5 h-3.5" />
            Guest Contributor Program
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            Write for SmartTools as a Verified Contributor
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-xl leading-relaxed">
            Are you a financial analyst, tax strategist, or consumer finance writer? Share your insights, audit calculation algorithms, and get featured on our authoritative contributor roster.
          </p>
        </div>
        <Link
          href="/write-for-us"
          className="px-8 py-4 bg-white text-blue-700 hover:bg-blue-50 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shrink-0 shadow-lg active:scale-95 flex items-center gap-2"
        >
          View Guidelines &amp; Pitch &rarr;
        </Link>
      </section>
    </div>
  );
}
