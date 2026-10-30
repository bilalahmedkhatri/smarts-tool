'use client';

import { useLinkStatus } from 'next/link';
import { LoaderCircle } from 'lucide-react';

export default function BlogCardLoading() {
  const { pending } = useLinkStatus();

  return (
    <span
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={pending
        ? 'absolute inset-0 z-10 flex cursor-wait items-center justify-center bg-white/90 p-4'
        : 'sr-only'}
    >
      {pending && (
        <span className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
          <LoaderCircle aria-hidden="true" className="h-4 w-4 shrink-0 motion-safe:animate-spin" />
          Opening article…
        </span>
      )}
    </span>
  );
}
