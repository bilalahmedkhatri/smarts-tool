type Heading = { id: string; heading: string; level: number };

export default function BlogTableOfContents({ headings }: { headings: Heading[] }) {
  const entries = headings.filter(entry => entry.heading.trim());
  if (!entries.length) return null;

  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="mb-4 text-sm font-bold text-slate-900">On this page</h2>
      <ul className="space-y-3 lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto">
        {entries.map(entry => (
          <li key={entry.id} className={entry.level > 2 ? 'ml-4' : undefined}>
            <a href={`#${entry.id}`} className="block break-words rounded text-sm leading-relaxed text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900">{entry.heading}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
