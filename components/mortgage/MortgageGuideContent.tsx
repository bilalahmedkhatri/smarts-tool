import React from 'react';
import Link from 'next/link';
import { Calculator, CheckCircle2, AlertTriangle, ArrowRight, TrendingDown, BookOpen, Layers, ShieldCheck } from 'lucide-react';

export default function MortgageGuideContent() {
  return (
    <div className="space-y-16 mt-16 pt-12 border-t border-slate-200 text-slate-700">
      {/* Section 1: Methodology and Mathematical Formula */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              How Mortgage Payments Are Calculated (The Mathematical Formula)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Standard institutional amortization modeling used by Fannie Mae, Freddie Mac, and commercial lenders.
            </p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-4">
          <p>
            The monthly principal and interest payment is determined using the standard fixed-rate amortization equation:
          </p>

          {/* Formula Display Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 font-mono text-center my-6 shadow-inner overflow-x-auto">
            <div className="text-lg sm:text-xl font-bold tracking-wider text-blue-400">
              M = P &times; [ r(1 + r)<sup>n</sup> ] / [ (1 + r)<sup>n</sup> - 1 ]
            </div>
            <p className="text-xs text-slate-400 mt-3 font-sans">
              Where M = Monthly Payment, P = Principal Loan Amount, r = Monthly Interest Rate, n = Total Number of Payments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-900 block mb-1">Variable P (Principal):</span>
              <p className="text-xs text-slate-600">The total borrowed balance: <em>Home Purchase Price &minus; Down Payment</em>.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-900 block mb-1">Variable r (Monthly Interest):</span>
              <p className="text-xs text-slate-600">The annual percentage interest rate divided by 12 (e.g., 6.50% annual = 0.065 / 12 = 0.005417).</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-900 block mb-1">Variable n (Number of Months):</span>
              <p className="text-xs text-slate-600">Total amortization months: <em>Loan Term in Years &times; 12</em> (e.g., 30 years = 360 payments; 15 years = 180 payments).</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-bold text-slate-900 block mb-1">Escrow Additions (T &amp; I):</span>
              <p className="text-xs text-slate-600">Annual property taxes and hazard insurance premiums divided by 12, collected monthly into an escrow account.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: PITI Components Explained */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Understanding PITI: What Makes Up Your Total Housing Payment?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Why your actual bank withdrawal is higher than just the principal loan balance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">P</span>
              Principal
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The direct portion of your payment that pays down the outstanding loan balance, building home equity month after month.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">I</span>
              Interest
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The fee charged by your lender to borrow the capital. In the early years of a loan, interest comprises the largest portion of your monthly payment.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs flex items-center justify-center font-bold">T</span>
              Property Taxes
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Assessed by local county or city governments to fund schools, roads, and emergency services. Typically ranges from 0.5% to 2.5% of assessed home value annually.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs flex items-center justify-center font-bold">I</span>
              Homeowners Insurance
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Protects your property against hazards like fire, wind, and storm damage. Required by all institutional mortgage lenders before funding.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs flex items-center justify-center font-bold">M</span>
              PMI (If Under 20% Down)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Private Mortgage Insurance protects the lender if you default. It is automatically required on conventional loans when down payment is less than 20%.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/70">
            <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-600 text-white text-xs flex items-center justify-center font-bold">H</span>
              HOA Fees (If Applicable)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Condo or community association assessments covering shared amenities, landscaping, and exterior maintenance. Factored into your Debt-to-Income (DTI) qualification.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Step-by-Step Worked Example (Real Numbers) */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Worked Example: $400,000 Home Purchase (30-Year vs 15-Year)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              A comprehensive breakdown showing monthly obligations, total interest, and the impact of loan duration.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          Suppose a buyer purchases a residential home for <strong>$400,000</strong> with a standard <strong>20% down payment ($80,000)</strong>, financing the remaining <strong>$320,000</strong>. Property taxes are estimated at 1.20% annually ($4,800/yr), homeowners insurance is $1,400/yr, and there are no HOA fees:
        </p>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 my-6">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3 sm:p-4">Payment Component</th>
                <th className="p-3 sm:p-4 bg-blue-50/60 text-blue-950 font-black">30-Year Fixed (6.50% Rate)</th>
                <th className="p-3 sm:p-4 bg-emerald-50/60 text-emerald-950 font-black">15-Year Fixed (5.85% Rate)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium">
              <tr>
                <td className="p-3 sm:p-4 text-slate-800">Monthly Principal &amp; Interest</td>
                <td className="p-3 sm:p-4 font-bold text-slate-900">$2,022.61</td>
                <td className="p-3 sm:p-4 font-bold text-slate-900">$2,674.52</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 text-slate-800">Monthly Property Tax (1.20%)</td>
                <td className="p-3 sm:p-4">$400.00</td>
                <td className="p-3 sm:p-4">$400.00</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 text-slate-800">Monthly Hazard Insurance</td>
                <td className="p-3 sm:p-4">$116.67</td>
                <td className="p-3 sm:p-4">$116.67</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 text-slate-800">Private Mortgage Insurance (PMI)</td>
                <td className="p-3 sm:p-4 text-emerald-600 font-semibold">$0.00 (20% Down)</td>
                <td className="p-3 sm:p-4 text-emerald-600 font-semibold">$0.00 (20% Down)</td>
              </tr>
              <tr className="bg-slate-50/80 font-bold text-slate-900">
                <td className="p-3 sm:p-4">Total Monthly PITI Payment</td>
                <td className="p-3 sm:p-4 text-blue-700 font-black text-sm sm:text-base">$2,539.28 / mo</td>
                <td className="p-3 sm:p-4 text-emerald-700 font-black text-sm sm:text-base">$3,191.19 / mo</td>
              </tr>
              <tr>
                <td className="p-3 sm:p-4 text-slate-800">Total Interest Paid over Loan Life</td>
                <td className="p-3 sm:p-4 font-bold text-rose-600">$408,141.05</td>
                <td className="p-3 sm:p-4 font-bold text-emerald-600">$161,413.60</td>
              </tr>
              <tr className="bg-emerald-50/80 font-black text-emerald-900">
                <td className="p-3 sm:p-4">Lifetime Interest Savings (15-Year)</td>
                <td className="p-3 sm:p-4 text-slate-400 font-normal">&mdash;</td>
                <td className="p-3 sm:p-4 text-emerald-700 font-black">$246,727.45 Saved!</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/60 text-xs sm:text-sm text-blue-900">
          <strong>Key Takeaway:</strong> While the 15-year fixed loan requires <strong>$651.91 more each month</strong>, it saves over <strong>$246,700 in lifetime interest</strong> and eliminates 15 years of debt obligation.
        </div>
      </section>

      {/* Companion Guide Callout */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl border border-blue-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
            In-Depth Companion Guide
          </span>
          <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-2">
            Want to see the step-by-step math done by hand?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            Read our comprehensive research publication: <em>How to Calculate Mortgage Payments (Formulas, Escrow &amp; 2026 Benchmarks)</em> for manual equations, lender worksheets, and tax implications.
          </p>
        </div>
        <Link
          href="/en/blog/mortgage-calculator-estimate-your-monthly-home-payments"
          className="shrink-0 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-blue-200 flex items-center gap-2"
        >
          Read Guide <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Section 4: 5 Strategic Levers to Lower Your Monthly Payment */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              5 Proven Strategies to Lower Your Monthly Mortgage Payment
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Actionable financial levers home buyers can use before and during loan origination.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              01
            </span>
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                Reach the 20% Down Payment Threshold &amp; Understand Statutory PMI Removal
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Putting 20% down eliminates Private Mortgage Insurance (PMI) on conventional loans. PMI typically costs between 0.5% and 1.5% of the loan amount annually ($120 to $350 monthly on an average home). Under the <strong>Homeowners Protection Act of 1998 (12 U.S.C. &sect; 4901 et seq.)</strong>, conventional borrowers gain two statutory protections:
              </p>
              <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1">
                <li>
                  <strong>Borrower-Initiated Cancellation (80% LTV):</strong> You can submit a written cancellation request once your loan balance reaches 80% of the original value (through scheduled payments or extra principal curtailment). Approval requires a good payment history (no 30-day late payments in 12 months, no 60-day lates in 24 months), certification of no junior liens (such as a second mortgage or HELOC), and servicer-ordered appraisal proof that the home has not declined below original value.
                </li>
                <li>
                  <strong>Automatic Termination (78% LTV):</strong> The loan servicer must automatically terminate PMI when the loan balance is scheduled to reach 78% of the original value based on the initial amortization schedule, provided the account is current.
                </li>
                <li>
                  <strong>Important Notice for FHA Borrowers:</strong> Unlike conventional PMI, <Link href="/loans/fha-loan-calculator" className="text-blue-600 font-semibold underline underline-offset-2">FHA loan</Link> Mortgage Insurance Premiums (MIP) under HUD Handbook 4000.1 do <em>not</em> cancel at 80% or 78% LTV. For FHA loans originated with under 10% down, annual MIP remains in effect for the entire life of the mortgage, which is why eligible buyers often compare <Link href="/loans/va-loan-calculator" className="text-blue-600 font-semibold underline underline-offset-2">VA loan</Link> or <Link href="/loans/usda-loan-calculator" className="text-blue-600 font-semibold underline underline-offset-2">USDA loan</Link> options.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              02
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Improve Your Credit Score to 740+</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mortgage lenders tier interest rates based on FICO scores. Boosting your score from fair (660) to exceptional (740+) can lower your interest rate by 0.50% to 0.85%, saving hundreds of dollars monthly and tens of thousands over the life of your mortgage. You can test how your credit tier affects borrowing power with our <Link href="/loans/home-loan-approval-calculator" className="text-blue-600 font-semibold underline underline-offset-2">home loan approval calculator</Link>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              03
            </span>
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-base">
                Purchase Mortgage Discount Points &amp; Apply TRID Comparison Standards
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                If you plan to live in the home for more than 5 to 7 years, purchasing discount points at closing can be highly cost-effective. One point costs 1% of the loan value and typically lowers your permanent interest rate by 0.25%.
              </p>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 space-y-1.5">
                <p className="font-semibold text-slate-800">
                  CFPB TRID / Regulation Z (12 CFR &sect; 1026.37) Comparison Framework:
                </p>
                <p>
                  Never evaluate competing loan offers by nominal interest rate alone, as lenders who charge steep discount points or origination fees will appear falsely cheaper on monthly payment. Always compare <strong>Page 3 of the CFPB Loan Estimate</strong>:
                </p>
                <ul className="list-disc pl-5 space-y-0.5">
                  <li><strong>Annual Percentage Rate (APR):</strong> Measures the total annual cost of credit, incorporating points and upfront financing fees.</li>
                  <li><strong>Total Interest Percentage (TIP):</strong> Shows total interest paid over the full loan term as a percentage of the amount borrowed.</li>
                  <li><strong>In 5 Years Total Cost:</strong> Compares total principal, interest, fees, and mortgage insurance paid over the first 60 months against total equity built, identifying true point break-even over your expected ownership timeline.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              04
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Shop Multiple Homeowners Insurance Quotes</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Insurance premiums vary by up to 40% between carriers for identical coverage levels. Bundling home and auto insurance or raising your deductible from $1,000 to $2,500 can significantly trim your monthly escrow payment.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-8 h-8 rounded-xl bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
              05
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Evaluate 7/1 or 10/1 ARM Options for Short Horizons</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                If you know you will relocate, upgrade, or downsize within 5 to 7 years, an Adjustable-Rate Mortgage (ARM) offers a lower fixed introductory rate than a traditional 30-year fixed loan during that initial period.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Assumptions, Escrow Rules, and Limitations Disclosure */}
      <section className="bg-slate-100/80 rounded-3xl p-6 sm:p-8 border border-slate-200 text-xs text-slate-600 leading-relaxed space-y-3">
        <div className="flex items-center gap-2 font-black text-slate-800 text-sm">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          Calculation Assumptions &amp; Regulatory Disclosures
        </div>
        <p>
          <strong>Escrow Accounts:</strong> Property taxes and homeowners insurance calculations are estimates based on standard monthly pro-rata schedules. Actual escrow buffers typically require lenders to maintain a 2-month cushion under federal RESPA (Real Estate Settlement Procedures Act) guidelines.
        </p>
        <p>
          <strong>Closing Costs Excluded:</strong> This calculator models ongoing recurring monthly housing costs (PITI). It does not include one-time closing costs such as lender origination fees (0.5%&ndash;1.5%), title and settlement charges, home appraisal ($400&ndash;$700), or state transfer taxes, which are paid out-of-pocket at closing.
        </p>
        <p>
          <strong>Statutory Mortgage Insurance Disclosures:</strong> Private Mortgage Insurance (PMI) cancellation thresholds (80% borrower-requested and 78% automatic termination) are governed by the federal Homeowners Protection Act of 1998 (12 U.S.C. &sect; 4901 et seq.) and apply solely to conventional conforming mortgages. Federal Housing Administration (FHA) loans operate under HUD Handbook 4000.1 rules, where Mortgage Insurance Premiums (MIP) do not cancel at 80% LTV and remain for the life of the loan when initial down payment is under 10%.
        </p>
        <p>
          <strong>TRID / Regulation Z Comparison Standards:</strong> Calculations performed here model nominal principal and interest amortization. Formal lending comparisons must incorporate the Truth in Lending Act / Regulation Z (12 CFR &sect; 1026.37) standardized disclosures on Page 3 of the CFPB Loan Estimate, specifically the Annual Percentage Rate (APR) and Total Interest Percentage (TIP).
        </p>
      </section>
    </div>
  );
}
