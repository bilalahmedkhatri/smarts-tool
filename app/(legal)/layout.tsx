import React from 'react';

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 bg-slate-50 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 sm:p-16 shadow-xl shadow-slate-200/50">
          {children}
        </div>
      </div>
    </main>
  );
}
