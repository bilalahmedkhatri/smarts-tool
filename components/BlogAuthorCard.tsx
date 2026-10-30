import { UserRound } from 'lucide-react';

type BlogAuthorCardProps = {
  name: string;
  designation?: string | null;
  description?: string | null;
  avatar?: string;
};

export default function BlogAuthorCard({ name, designation, description, avatar }: BlogAuthorCardProps) {
  return (
    <section aria-label="About the author" className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">About the author</p>
      <div className="flex items-start gap-4">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt={name} width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400"><UserRound className="h-7 w-7" /></span>
        )}
        <div className="min-w-0 break-words">
          <h2 className="text-xl font-bold text-slate-900">{name}</h2>
          {designation && <p className="mt-1 text-sm text-slate-500">{designation}</p>}
          {description && <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600">{description}</p>}
        </div>
      </div>
    </section>
  );
}
