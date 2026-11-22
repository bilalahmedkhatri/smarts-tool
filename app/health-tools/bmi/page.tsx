import BMIPage from '@/sections/bmi/BMIPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';
import RelatedCalculators from '@/components/RelatedCalculators';

export const metadata: Metadata = {
  title: 'Free BMI Calculator | Health & Body Mass Index Tool',
  description: 'Calculate your Body Mass Index (BMI) quickly and accurately. Understand your weight category and health status with our free health tool.',
  keywords: ['bmi calculator', 'body mass index', 'health tool', 'weight category', 'fitness calculator', 'body fat estimator'],
  alternates: {
    canonical: '/health-tools/bmi',
  },
  openGraph: {
    title: 'Free BMI Calculator | Health & Body Mass Index Tool',
    description: 'Calculate your Body Mass Index (BMI) quickly and accurately.',
    url: '/health-tools/bmi',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="BMI Calculator"
        description="Calculate your Body Mass Index (BMI) quickly and accurately."
        url="/health-tools/bmi"
        category="HealthApplication"
      />
      <BMIPage />
      <RelatedCalculators currentPath="/health-tools/bmi" title="Financial & Budgeting Tools" subtitle="Pair your health goals with sound financial wellness. Plan your health budget, emergency reserves, and long-term security." />
    </>
  );
}
