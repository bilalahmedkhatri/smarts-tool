import { LoaderCircle } from 'lucide-react';

export default function BlogLoading() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[50vh] w-full items-center justify-center py-12">
      <LoaderCircle aria-hidden="true" className="h-8 w-8 text-slate-500 motion-safe:animate-spin" />
      <span className="sr-only">Loading blog content…</span>
    </div>
  );
}
