import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  getContributorBySlug,
  getAllContributors,
} from '@/lib/data/contributors';
import {
  CheckCircle2,
  MapPin,
  ExternalLink,
  Mail,
  ArrowRight,
  Sparkles,
  Award,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllContributors().map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const contributor = getContributorBySlug(slug);

  if (!contributor) {
    return {
      title: 'Contributor Not Found | SmartTools',
      description: 'The requested contributor profile does not exist.',
      robots: { index: false, follow: false },
    };
  }

  const title = `${contributor.name} – ${contributor.badge} | SmartTools Editorial`;
  const description = `${contributor.name} (${contributor.role}). ${contributor.bio.slice(0, 155)}...`;

  return {
    title,
    description,
    keywords: [
      contributor.name,
      contributor.role,
      'guest contributor finance',
      'financial writer',
      'SmartTools editorial',
      ...contributor.tags,
    ],
    alternates: {
      canonical: `/contributors/${contributor.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/contributors/${contributor.slug}`,
      type: 'profile',
      images: [{ url: contributor.avatar, alt: contributor.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [contributor.avatar],
    },
  };
}

export default async function ContributorProfilePage({ params }: Props) {
  const { slug } = await params;
  const contributor = getContributorBySlug(slug);

  if (!contributor) {
    notFound();
  }

  const allContributors = getAllContributors();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: contributor.name,
      jobTitle: contributor.role,
      description: contributor.bio,
      image: contributor.avatar,
      knowsAbout: contributor.tags,
      url: `https://www.e-sahulat.com/contributors/${contributor.slug}`,
      worksFor: {
        '@type': 'Organization',
        name: 'SmartTools',
        url: 'https://www.e-sahulat.com',
      },
    },
  };

  return (
    <div className="w-full max-w-6xl mx-auto py-8 px-4 sm:px-6 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <Link href="/contributors" className="hover:text-blue-600 transition-colors">Editorial Creators</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        <span className="text-slate-700 font-bold">{contributor.name}</span>
      </nav>

      {/* Hero Profile Card */}
      <section className="bg-white rounded-[36px] border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50/70 via-indigo-50/40 to-transparent rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative flex flex-col md:flex-row items-start gap-8 lg:gap-10">
          {/* Avatar with Status */}
          <div className="relative shrink-0 mx-auto md:mx-0">
            <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden ring-4 ring-slate-100 shadow-lg bg-slate-100">
              <img
                src={contributor.avatar}
                alt={contributor.name}
                width={160}
                height={160}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md flex items-center gap-1 ${contributor.isGuest
                  ? 'bg-gradient-to-r from-rose-500 to-amber-500'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600'
                }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-4 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {contributor.name}
              </h1>
              <span className="text-xs font-semibold text-slate-400">
                {contributor.handle}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase ${contributor.isGuest
                    ? 'bg-rose-50 text-rose-600 border border-rose-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}
              >
                {contributor.badge}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5 text-blue-600">
                <Award className="w-4 h-4" />
                {contributor.role}
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-4 h-4 text-slate-400" />
                {contributor.location}
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-3xl">
              {contributor.bio}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
              {contributor.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Social Buttons */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-4">
              {contributor.socials.twitter && (
                <a
                  href={contributor.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95"
                >
                  Twitter / X
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>
              )}
              {contributor.socials.github && (
                <a
                  href={contributor.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  GitHub
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </a>
              )}
              {contributor.socials.linkedin && (
                <a
                  href={contributor.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  LinkedIn
                  <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
                </a>
              )}
              {contributor.socials.emailDesk && (
                <a
                  href={contributor.socials.emailDesk}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all active:scale-95"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  Email Desk
                </a>
              )}
            </div>
          </div>
        </div>

        {/* 5 Stats Counter Cards */}
        <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
            <span className="block text-2xl font-black text-slate-900">
              {contributor.stats.publishedGuides}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 block">
              Guides Published
            </span>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
            <span className="block text-2xl font-black text-slate-900">
              {contributor.stats.auditedCalculators}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 block">
              Calculators Audited
            </span>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
            <span className="block text-2xl font-black text-blue-600">
              {contributor.stats.benchmarksVerified}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 block">
              Benchmarks Verified
            </span>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
            <span className="block text-2xl font-black text-emerald-600">
              {contributor.stats.averageRating}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 block">
              Peer Review Score
            </span>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100 col-span-2 sm:col-span-1">
            <span className="block text-2xl font-black text-indigo-600">
              {contributor.stats.tenure}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 block">
              Editorial Tenure
            </span>
          </div>
        </div>
      </section>

      {/* Dispatches & Guides Section */}
      <section aria-labelledby="dispatches-title" className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="dispatches-title" className="text-2xl font-black text-slate-900 tracking-tight">
              Dispatches &amp; Guides by {contributor.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Exclusive research, financial breakdowns, and guides authored or reviewed by {contributor.name}.
            </p>
          </div>
          <Link
            href="/en/blog"
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            All Guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {contributor.works.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contributor.works.map((work) => (
              <article
                key={work.title}
                className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 hover:border-blue-300 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase tracking-wider mb-3">
                    <span className="text-blue-600">{work.category}</span>
                    <time dateTime={work.publishDate}>{work.publishDate}</time>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-2">
                    <Link href={work.href}>{work.title}</Link>
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {work.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  {work.badge && (
                    <span className="text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {work.badge}
                    </span>
                  )}
                  <Link
                    href={work.href}
                    className="text-xs font-bold text-blue-600 group-hover:text-blue-700 inline-flex items-center gap-1"
                  >
                    Read Guide &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-50 rounded-3xl border border-slate-200 text-slate-400">
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-semibold">No published dispatches registered for this profile yet.</p>
          </div>
        )}
      </section>

      {/* Calculators Audited & Scored */}
      <section aria-labelledby="audited-tools-title" className="space-y-6">
        <div>
          <h2 id="audited-tools-title" className="text-2xl font-black text-slate-900 tracking-tight">
            Calculators Audited &amp; Scored by {contributor.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Mathematical review, formula verification, and validation notes conducted by this contributor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contributor.auditedTools.map((tool) => (
            <div
              key={tool.title}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {tool.status}
                  </span>
                  <span className="text-xs font-black text-slate-900">
                    {tool.score}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  <Link href={tool.href} className="hover:text-blue-600 transition-colors">
                    {tool.title}
                  </Link>
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tool.notes}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <Link
                  href={tool.href}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                >
                  Open Calculator &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Staff & Creators Directory */}
      <section aria-labelledby="editorial-roster-title" className="space-y-6 pt-6 border-t border-slate-200">
        <div>
          <h2 id="editorial-roster-title" className="text-2xl font-black text-slate-900 tracking-tight">
            SmartTools Editorial Staff &amp; Creators
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Select any content creator or editor to view their published works, hardware/software benchmarks, and audited tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allContributors.map((c) => {
            const isCurrent = c.slug === contributor.slug;
            return (
              <div
                key={c.slug}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${isCurrent
                    ? 'bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/20 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                  }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={c.avatar}
                    alt={c.name}
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-xl object-cover shrink-0 bg-slate-100"
                  />
                  <div className="min-w-0">
                    <span className="font-bold text-sm text-slate-900 block truncate">
                      {c.name}
                    </span>
                    <span className="text-[11px] text-slate-400 block truncate font-medium">
                      {c.role}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 ml-2">
                  {isCurrent ? (
                    <span className="text-[11px] font-black uppercase text-blue-600 bg-white px-2 py-1 rounded-md shadow-xs">
                      Active
                    </span>
                  ) : (
                    <Link
                      href={`/contributors/${c.slug}`}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      View &rarr;
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Guest Post CTA Banner */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[32px] p-8 sm:p-10 text-white shadow-xl shadow-blue-200/50 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider text-white">
            <Sparkles className="w-3.5 h-3.5" />
            Guest Contributor Program
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Want to Join Our Editorial Roster?
          </h2>
          <p className="text-sm text-blue-100 max-w-xl leading-relaxed">
            We accept high-quality guest posts, financial case studies, and calculation guides from verified practitioners, accountants, and engineers.
          </p>
        </div>
        <Link
          href="/write-for-us"
          className="px-8 py-4 bg-white text-blue-700 hover:bg-blue-50 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shrink-0 shadow-lg active:scale-95 flex items-center gap-2"
        >
          Write for Us &rarr;
        </Link>
      </section>
    </div>
  );
}
