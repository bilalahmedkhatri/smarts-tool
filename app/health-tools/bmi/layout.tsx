import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BMI Calculator - Body Mass Index | SmartTools',
  description: 'Calculate your Body Mass Index (BMI) using our free tool. Supports Metric and US units. Check your healthy weight range instantly.',
};

export default function BMILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
