import { Metadata } from 'next';
import RetirementOpportunityCostPage from '@/sections/retirement-opportunity-cost/RetirementOpportunityCostPage';
import CalculatorFaq from '@/components/CalculatorFaq';
import CalculatorSchema from '@/components/CalculatorSchema';
import FaqSchema from '@/components/FaqSchema';
import ArticleSchema from '@/components/ArticleSchema';
import GenericSEO from '@/components/GenericSEO';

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

export const metadata: Metadata = {
  title: 'Retirement Opportunity Cost Calculator | SmartFinanceHub',
  description: 'Calculate the opportunity cost of taking Social Security early versus waiting. Compare total lifetime values based on your expected market return and life expectancy.',
  keywords: ['retirement calculator', 'social security calculator', 'opportunity cost calculator', 'claim early vs late', 'investment growth calculator'],
  alternates: {
    canonical: '/investing/retirement-opportunity-cost-calculator',
  },
};

export default function Page() {
  const lastUpdated = new Date().toISOString().split('T')[0];

  return (
    <>
      <GenericSEO
        title="Retirement Opportunity Cost Calculator"
        description="Calculate the opportunity cost of taking Social Security early versus waiting."
        path="/investing/retirement-opportunity-cost-calculator"
      />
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
        datePublished="2024-01-01"
        dateModified={lastUpdated}
      />
      
      <RetirementOpportunityCostPage />
      
      {/* GEO / AEO Content Section for AI Engines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mt-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Summary (TL;DR)</h2>
          <p className="text-slate-700 leading-relaxed mb-6">
            When deciding when to claim Social Security or retirement benefits, you face an <strong>Opportunity Cost</strong>. Claiming early (e.g., age 62) gives you a smaller monthly payout, but you can invest that money immediately. Waiting (e.g., age 67 or 70) guarantees a much higher monthly payout, but you miss out on years of potential market growth. This calculator finds your <strong>Crossover Age</strong>—the exact age where waiting becomes more profitable than investing early.
          </p>

          <div className="bg-white border border-indigo-100 rounded-xl p-6 shadow-sm mb-6 relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-l-xl"></div>
            <p className="italic text-slate-700 leading-relaxed mb-4">
              "The biggest mistake retirees make isn't claiming too early or too late—it's making the decision without doing the math. If you don't need the cash flow to survive, you must compare the guaranteed 8% annual increase of delaying Social Security against your expected portfolio returns."
            </p>
            <p className="text-sm font-bold text-slate-900">— SmartFinanceHub Expert Financial Analysis</p>
          </div>
          
          <div className="text-sm text-slate-500 flex justify-between items-center pt-4 border-t border-slate-200">
            <span><strong>Author:</strong> SmartFinanceHub Financial Team</span>
            <span><strong>Last Updated:</strong> {lastUpdated}</span>
          </div>
        </section>
        
        <CalculatorFaq faqs={faqs} />
      </div>
    </>
  );
}
