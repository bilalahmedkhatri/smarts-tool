import MortgageCalculator from '@/components/MortgageCalculator';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Mortgage Calculator | Calculate Monthly Payments',
  description: 'Easily calculate your monthly mortgage payment including principal, interest, taxes, and insurance. See your amortization schedule instantly.',
};

export default function Home() {
  return (
    <main className="flex-1 flex flex-col w-full">
      <MortgageCalculator />

      {/* SEO Content Section */}
      <div className="w-full bg-slate-50 border-t border-slate-200">
        <div className="max-w-screen-xl mx-auto p-6 sm:p-10 lg:p-12 text-slate-800">
          <div className="prose prose-slate max-w-none">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">How Our Mortgage Calculator Works</h2>
            
            <p className="text-base leading-relaxed mb-6 text-slate-600">
              Buying a home is one of the most significant financial decisions you&apos;ll ever make. Our comprehensive mortgage calculator helps you estimate your true monthly payment by combining factors like your home price, down payment, interest rate, loan term, property taxes, home insurance, and HOA fees.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-10">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">1. Principal & Interest (P&amp;I)</h3>
                <p className="text-sm text-slate-600">
                  The main portion of your mortgage payment goes towards the principal (the amount you borrowed) and interest (what the lender charges you to borrow the money). In the early years of your loan, mostly interest is paid. Over time, more of your payment goes towards the principal&mdash;a process called amortization.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">2. Down Payment</h3>
                <p className="text-sm text-slate-600">
                  Your down payment directly impacts your loan amount. Putting down 20% or more often helps you avoid paying Private Mortgage Insurance (PMI), saving you hundreds of dollars per month. Our calculator automatically adjusts loan amounts based on your down payment percentage or dollar value.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">3. Property Taxes & Insurance</h3>
                <p className="text-sm text-slate-600">
                  Lenders typically require you to pay a portion of your annual property taxes and homeowners insurance each month into an escrow account. These &quot;hidden&quot; costs can significantly increase your monthly payment, which is why our calculator lets you include them for a clear, complete picture.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-3">4. Loan Term & Rate</h3>
                <p className="text-sm text-slate-600">
                  The length of your loan and your interest rate dictate your total cost. A 15-year loan features higher monthly payments but saves you tens of thousands in interest compared to a 30-year term. Experiment with different rates and terms to find the perfect balance between monthly affordability and long-term savings.
                </p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Frequently Asked Questions</h3>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-sm uppercase tracking-wide text-slate-900">What is an amortization schedule?</h4>
                <p className="mt-2 text-sm text-slate-600">An amortization schedule is a complete table of periodic loan payments, showing the amount of principal and the amount of interest that comprise each payment until the loan is paid off. Our visual chart helps you quickly see how your balance decreases over the years.</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200">
                <h4 className="font-bold text-sm uppercase tracking-wide text-slate-900">How much should my down payment be?</h4>
                <p className="mt-2 text-sm text-slate-600">While 20% is ideal to avoid PMI (Private Mortgage Insurance), many loans allow down payments as low as 3% or 3.5%. However, lower down payments mean larger loan amounts and higher monthly payments.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
