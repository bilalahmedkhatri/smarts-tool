import React from 'react';

export default function TaxSEO() {
  return (
    <div className="prose prose-slate max-w-none bg-white p-8 lg:p-12 rounded-2xl border border-slate-200 shadow-sm mt-12">
      <h2 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Understanding US Income Tax in 2025</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h3 className="text-lg font-bold text-blue-700 mb-3 flex items-center gap-2">
            <span className="w-8 h-8 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-sm">01</span>
            Federal Income Tax
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            The US uses a progressive tax system with 7 brackets ranging from 10% to 37%. Your tax rate increases as your income crosses specific thresholds. For 2025, the standard deduction has been adjusted for inflation to $15,750 for individuals.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h3 className="text-lg font-bold text-indigo-700 mb-3 flex items-center gap-2">
            <span className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center text-sm">02</span>
            FICA Taxes
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            FICA (Federal Insurance Contributions Act) consists of Social Security and Medicare taxes. Social Security is 6.2% on the first $176,100 (for 2025), and Medicare is 1.45% on all income.
          </p>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-4">How to Calculate Your Take-Home Pay</h3>
      <p className="text-slate-600 mb-6">
        Calculating your net pay involves several steps. First, subtract any pre-tax deductions (like 401k or health insurance) from your gross salary. Then, subtract the standard deduction to find your taxable income. Apply the federal and state tax brackets to this amount, and finally subtract FICA taxes.
      </p>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8">
        <h4 className="text-blue-900 font-bold mb-2">Pro Tip: States with No Income Tax</h4>
        <p className="text-blue-800 text-sm">
          If you live in Alaska, Florida, Nevada, South Dakota, Tennessee, Texas, Washington, or Wyoming, you don't pay any state income tax! New Hampshire also does not tax earned income.
        </p>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
      <div className="space-y-6">
        <div>
          <h4 className="font-bold text-slate-800">What is the difference between Gross and Net Pay?</h4>
          <p className="text-sm text-slate-600">Gross pay is what you earn before any taxes or deductions. Net pay (take-home pay) is what actually hits your bank account after everything has been taken out.</p>
        </div>
        <div>
          <h4 className="font-bold text-slate-800">Why is my effective tax rate lower than my bracket?</h4>
          <p className="text-sm text-slate-600">Because of the progressive system, only the portion of your income in the highest bracket is taxed at that rate. Your total tax divided by your total income gives you the effective rate.</p>
        </div>
      </div>
    </div>
  );
}
