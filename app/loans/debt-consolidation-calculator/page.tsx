import { Metadata } from 'next';
import DebtConsolidationClient from './DebtConsolidationClient';
import RelatedCalculators from '@/components/RelatedCalculators';
import FaqSchema from '@/components/FaqSchema';
import CalculatorSchema from '@/components/CalculatorSchema';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';
import personalLoanContent from '@/lib/data/personal-loan-content.json';

export const metadata: Metadata = {
  title: 'Debt Consolidation Calculator – Loan Savings & Monthly Payment',
  description: 'Compare debt consolidation loan payments, interest savings, and repayment timelines.',
  keywords: ['debt consolidation calculator', 'consolidation loan savings', 'debt payoff calculator', 'combine debt calculator'],
};

export default function DebtConsolidationPage() {
  const faqs = [
    {
      question: "What is debt consolidation?",
      answer: "Debt consolidation is the process of taking out a new loan to pay off multiple smaller debts, usually credit cards or personal loans. The goal is to simplify payments and ideally secure a lower overall interest rate."
    },
    {
      question: "Is debt consolidation a good idea?",
      answer: "It can be a good idea if the new consolidation loan has a lower interest rate than your current debts and you are committed to not accumulating new debt. It simplifies your finances into one monthly payment."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <CalculatorSchema 
        name="Debt Consolidation Calculator"
        description="Compare debt consolidation loan payments, interest savings, and repayment timelines."
        url="/loans/debt-consolidation-calculator"
      />
      <FaqSchema faqs={faqs} />
      
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Debt Consolidation Calculator</h1>
        <p className="text-lg text-slate-600">
          See whether consolidating multiple debts into one payment can reduce interest and simplify repayment.
        </p>
      </header>

      {/* The Interactive Calculator Component */}
      <DebtConsolidationClient />

      <GenericSEO content={personalLoanContent as SEOContent} />

      <RelatedCalculators />
    </div>
  );
}
