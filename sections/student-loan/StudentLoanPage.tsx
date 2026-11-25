"use client";

import { useStudentLoanCalculator } from '../../hooks/useStudentLoanCalculator';
import { StudentLoanSidebar } from './StudentLoanSidebar';
import { StudentLoanResultsView } from './StudentLoanResults';
import SectionHeader from '../../components/common/SectionHeader';
import ResponsiveCalculatorLayout from '@/components/common/ResponsiveCalculatorLayout';
import { useSettings } from '@/context/SettingsContext';
import { Suspense } from 'react';
import studentLoanContent from '@/lib/data/student-loan-content.json';
import GenericSEO, { SEOContent } from '@/components/common/GenericSEO';
import EditorialTrustBar from '@/components/EditorialTrustBar';
import Link from 'next/link';

function StudentLoanPageContent() {
  const { settings } = useSettings();
  const { inputs, results, updateInputs, isLoaded } = useStudentLoanCalculator();

  if (!isLoaded) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading Calculator...</div>;
  }

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
      <div className="  pt-8">
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Student Loan Payment Calculator (2026)
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Estimate your monthly payments and see how extra payments can save you thousands.</p>
        </div>

        <EditorialTrustBar
          lastUpdated="November 2026"
          authorName="David Chen"
          authorRole="Credit Risk & Debt Payoff Strategist"
          authorHref="/contributors/david-chen"
          reviewerName="Ashaaz Ahmed"
          reviewerRole="Financial Advisor & Content Strategist"
          reviewerHref="/contributors/ashaaz-ahmed"
          benchmarkRule="Updated for 2026 Federal Repayment & FAFSA SAI Standards"
        />

        <ResponsiveCalculatorLayout
          sidebar={<StudentLoanSidebar inputs={inputs} onUpdate={updateInputs} />}
          results={
            <div className="space-y-12">
              <SectionHeader
                title="Repayment Analysis"
                subtitle="Understand your loan obligation"
                description="Use this calculator to determine your monthly student loan payments based on your loan amount, interest rate, and term. Explore how adding extra monthly payments can help you pay off your debt faster."
              />
              <StudentLoanResultsView results={results} />
            </div>
          }
          seo={!settings.expertMode ? (
            <>
              <GenericSEO content={studentLoanContent as SEOContent} />
              <section className="mt-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    2026 Federal Student Loan Repayment Plans &amp; FAFSA SAI Updates
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    Current Federal Student Aid (studentaid.gov) rules—updated from the retired EFC model to the Student Aid Index (SAI).
                  </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-3 sm:p-4">Repayment Plan</th>
                        <th className="p-3 sm:p-4">Term</th>
                        <th className="p-3 sm:p-4">Monthly Payment Structure</th>
                        <th className="p-3 sm:p-4">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-medium text-slate-700">
                      <tr>
                        <td className="p-3 sm:p-4 font-bold text-slate-900">Standard Repayment</td>
                        <td className="p-3 sm:p-4">10 Years</td>
                        <td className="p-3 sm:p-4">Fixed monthly payments</td>
                        <td className="p-3 sm:p-4">Minimizing total lifetime interest</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold text-slate-900">Graduated Repayment</td>
                        <td className="p-3 sm:p-4">10 Years</td>
                        <td className="p-3 sm:p-4">Starts low, increases every 2 years</td>
                        <td className="p-3 sm:p-4">Borrowers expecting steady income growth</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold text-slate-900">Income-Based (IBR / SAVE)</td>
                        <td className="p-3 sm:p-4">20–25 Years</td>
                        <td className="p-3 sm:p-4">5%–15% of discretionary income</td>
                        <td className="p-3 sm:p-4">High debt-to-income ratios &amp; forgiveness</td>
                      </tr>
                      <tr>
                        <td className="p-3 sm:p-4 font-bold text-slate-900">PSLF (Public Service)</td>
                        <td className="p-3 sm:p-4">10 Years (120 payments)</td>
                        <td className="p-3 sm:p-4">Qualifying IDR payments</td>
                        <td className="p-3 sm:p-4">Government &amp; 501(c)(3) non-profit workers</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold">
                  <Link href="/loans/student-loan-forgiveness" className="text-blue-600 hover:underline">
                    Explore Student Loan Forgiveness &amp; SAVE Estimator &rarr;
                  </Link>
                  <Link href="/loans/student-loan-refinance" className="text-blue-600 hover:underline">
                    Compare Student Loan Refinance Rates &rarr;
                  </Link>
                </div>
              </section>
            </>
          ) : undefined}
        />
      </div>
    </main>
  );
}

export default function StudentLoanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest animate-pulse">Loading...</div>}>
      <StudentLoanPageContent />
    </Suspense>
  );
}
