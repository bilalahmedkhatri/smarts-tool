import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'US Salary Tax Calculator 2025 | SmartTools',
  description: 'Calculate your take-home pay, federal taxes, and state taxes for 2025. Supports all 50 states and various filing statuses.',
};

export default function TaxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
