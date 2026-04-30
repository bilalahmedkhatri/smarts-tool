import React from 'react';

export default function InvestingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-screen-2xl mx-auto">
      {children}
    </div>
  );
}
