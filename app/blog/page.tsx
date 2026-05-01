import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Financial Blog & Guides – SmartTools',
  description: 'Expert advice, financial guides, and tips on mortgages, personal loans, credit cards, investing, and more.',
  keywords: ['financial blog', 'money tips', 'personal finance guides', 'investment advice', 'loan tips'],
};

const blogPosts = [
  {
    title: "When Is a Balance Transfer Actually Worth It?",
    excerpt: "A 0% introductory APR can save you thousands in credit card interest, but only if you avoid the common pitfalls. Here is how to know if a balance transfer makes sense for you.",
    slug: "is-balance-transfer-worth-it",
    category: "Credit Cards"
  },
  {
    title: "How Much Car Can You Afford on a $60k Salary?",
    excerpt: "With auto loan rates soaring, it's more important than ever to understand the 20/4/10 rule and how your income dictates your borrowing power.",
    slug: "how-much-car-can-i-afford",
    category: "Auto Loans"
  },
  {
    title: "The 10% Rule: How to Maximize Your 401(k) Match",
    excerpt: "Leaving your employer's 401(k) match on the table is like turning down free money. Learn the optimal strategy for retirement contributions.",
    slug: "maximize-401k-match",
    category: "Investing"
  }
];

export default function BlogIndexPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Financial Guides & Insights</h1>
        <p className="text-xl text-slate-600">
          Make smarter financial decisions with our expert-written guides, tips, and strategies.
        </p>
      </header>

      <div className="grid gap-8">
        {blogPosts.map((post) => (
          <article key={post.slug} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 transition-shadow hover:shadow-md">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2 block">
              {post.category}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              <Link href={`/blog/${post.slug}`} className="hover:text-blue-700 transition-colors">
                {post.title}
              </Link>
            </h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            <Link 
              href={`/blog/${post.slug}`}
              className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors"
            >
              Read full article
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
