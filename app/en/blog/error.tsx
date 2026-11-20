'use client';

export default function BlogError({ reset }: { reset: () => void }) {
  return <div className="max-w-4xl mx-auto py-12 px-4" role="alert">
    <h1 className="text-2xl font-bold text-slate-900 mb-4">Blog temporarily unavailable</h1>
    <p className="text-slate-600 mb-6">Please try again shortly.</p>
    <button onClick={reset} className="text-blue-600 font-medium">Try again</button>
  </div>;
}
