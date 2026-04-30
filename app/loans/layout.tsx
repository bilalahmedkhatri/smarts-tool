import React from 'react';

export default function LoansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-screen-2xl mx-auto sm:px-6">
      {children}
    </div>
  );
}
