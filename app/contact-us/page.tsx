import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { verifiedContact } from '@/lib/site-contact';

export const metadata: Metadata = {
  title: 'Contact SmartTools',
  description: 'Contact SmartTools with questions or feedback about our calculators.',
  alternates: { canonical: '/contact-us' },
};

export default function ContactPage() {
  if (!verifiedContact) notFound();

  return (
    <article className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-6">Contact SmartTools</h1>
      <p className="text-slate-600 mb-6">For questions, feedback, or to report a problem with a calculator, please use our public contact below.</p>
      <a href={verifiedContact.href} className="text-blue-700 font-semibold underline break-words">{verifiedContact.label}</a>
    </article>
  );
}
