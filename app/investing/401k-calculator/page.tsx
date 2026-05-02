import Four01kPage from '@/sections/investing/Four01kPage';
import { Metadata } from 'next';
import CalculatorSchema from '@/components/CalculatorSchema';

export const metadata: Metadata = {
  title: '401k Calculator – Retirement Contribution Growth Estimate',
  description: 'Estimate 401k growth, employer matching, and retirement account balance over time using our free 401k planner.',
  keywords: ['401k calculator', 'retirement contribution calculator', '401k growth estimator', 'employer match calculator', 'retirement planning tool'],
  alternates: {
    canonical: '/investing/401k-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema 
        name="401k Calculator"
        description="Estimate 401k growth, employer matching, and retirement account balance over time."
        url="/investing/401k-calculator"
      />
      <Four01kPage />
    </>
  );
}
