import { Metadata } from 'next';
import RetirementOpportunityCostPage from '@/sections/retirement-opportunity-cost/RetirementOpportunityCostPage';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import ArticleSchema from '@/components/ArticleSchema';
import RelatedCalculators from '@/components/RelatedCalculators';
import GenericSEO, { type SEOContent } from '@/components/common/GenericSEO';

const faqs = [
  {
    question: 'What is the opportunity cost of delaying Social Security?',
    answer: 'The opportunity cost is the money you could have received by claiming early, plus the potential investment returns you could have earned if you invested those early payments.',
  },
  {
    question: 'How do market returns affect my decision?',
    answer: 'If you expect high market returns, taking benefits early and investing them can sometimes outperform waiting for a larger benefit. However, waiting provides a guaranteed, inflation-adjusted increase without market risk.',
  },
  {
    question: 'What is a crossover age?',
    answer: 'The crossover age is the point at which the total lifetime value of waiting to claim overtakes the total lifetime value of claiming early and investing. If you live past this age, waiting was the better financial choice.',
  },
];

const seoContent: SEOContent = {
  title: 'Retirement Opportunity Cost Explained',
  valueProposition: 'Compare the lifetime value of claiming benefits early and investing them with waiting for larger monthly benefits.',
  educationalSections: [{
    title: 'Understanding opportunity cost',
    content: 'Claiming early gives you smaller monthly payments that you can invest immediately. Waiting can increase your monthly benefit, but you miss out on years of payments and potential investment growth. This calculator estimates the crossover age where waiting becomes more valuable than claiming early and investing.',
  }],
  proTips: [],
  faqs,
};

export const metadata: Metadata = {
  title: 'Retirement Opportunity Cost Calculator | SmartFinanceHub',
  description: 'Calculate the opportunity cost of taking Social Security early versus waiting. Compare total lifetime values based on your expected market return and life expectancy.',
  keywords: ['retirement calculator', 'social security calculator', 'opportunity cost calculator', 'claim early vs late', 'investment growth calculator'],
  alternates: {
    canonical: '/investing/retirement-opportunity-cost-calculator',
  },
};

export default function Page() {
  return (
    <>
      <CalculatorSchema
        name="Retirement Opportunity Cost Calculator"
        description="Calculate the opportunity cost of taking Social Security early versus waiting."
        url="/investing/retirement-opportunity-cost-calculator"
      />
      <FaqSchema faqs={faqs} />
      <ArticleSchema
        title="Retirement Opportunity Cost Calculator"
        description="Calculate the opportunity cost of taking Social Security early versus waiting. Compare total lifetime values based on your expected market return and life expectancy."
        url="/investing/retirement-opportunity-cost-calculator"
        authorName="SmartFinanceHub Financial Team"
      />
      
      <RetirementOpportunityCostPage />
      
      <GenericSEO content={seoContent} />
      <RelatedCalculators currentPath="/investing/retirement-opportunity-cost-calculator" />
    </>
  );
}
