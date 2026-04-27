import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loan Comparison Tool | Compare Two Loans Side-by-Side',
  description: 'Compare interest rates, loan terms, and monthly payments for two different loan options. Find the best value with our side-by-side analysis.',
};

export default function LoanComparisonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
