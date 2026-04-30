import { notFound } from 'next';
import { Metadata } from 'next';
import Link from 'next/link';

// Dummy blog content data source for the scaffold
const blogPosts = {
  "is-balance-transfer-worth-it": {
    title: "When Is a Balance Transfer Actually Worth It?",
    category: "Credit Cards",
    publishDate: "2024-05-15",
    content: `
      <p>Credit card debt is notoriously expensive. With average APRs hovering around 20% to 24%, a high balance can keep you trapped in a cycle of minimum payments that barely touch the principal.</p>
      
      <p>A balance transfer to a 0% introductory APR card seems like the perfect escape hatch. But is it always worth it?</p>
      
      <h2>The Mathematics of a Balance Transfer</h2>
      <p>When you initiate a balance transfer, you are moving your debt from a high-interest card to a new card offering a promotional low or 0% interest rate for a set period (usually 12 to 21 months). However, this move isn't completely free.</p>
      
      <p>Almost all cards charge a <strong>Balance Transfer Fee</strong>, typically between 3% and 5% of the total amount transferred. If you transfer $5,000, you are instantly adding $150 to $250 to your balance.</p>
      
      <h2>When It Makes Sense</h2>
      <ul>
        <li><strong>You have a concrete payoff plan:</strong> A balance transfer is only effective if you use the 0% window to aggressively pay down the principal.</li>
        <li><strong>The math checks out:</strong> The interest you save over the promotional period must be significantly higher than the transfer fee.</li>
        <li><strong>You won't rack up new debt:</strong> Emptying your old credit card only to fill it back up with new purchases defeats the purpose.</li>
      </ul>

      <h2>Calculate Your Savings</h2>
      <p>Don't guess. Use our <a href="/credit/balance-transfer-calculator" class="text-blue-600 font-medium hover:underline">Balance Transfer Calculator</a> to plug in your exact numbers. It factors in the transfer fee, your current APR, and your monthly payments to show you exactly how much money and time you will save.</p>
    `
  },
  "how-much-car-can-i-afford": {
    title: "How Much Car Can You Afford on a $60k Salary?",
    category: "Auto Loans",
    publishDate: "2024-05-12",
    content: `
      <p>Buying a car is one of the largest financial decisions you'll make, second only to buying a home. But falling in love with a car on the lot before understanding how it fits into your budget is a recipe for financial stress.</p>

      <h2>The 20/4/10 Rule</h2>
      <p>Financial experts have long relied on the 20/4/10 rule as a baseline for responsible car buying:</p>
      <ul>
        <li><strong>20% Down Payment:</strong> You should put down at least 20% to avoid being "underwater" (owing more than the car is worth) the moment you drive it off the lot.</li>
        <li><strong>4-Year Loan Term:</strong> Keep the financing term to 48 months or less to minimize the total interest you pay.</li>
        <li><strong>10% of Gross Income:</strong> Your total vehicle expenses (including loan payment, insurance, and gas) should not exceed 10% of your gross monthly income.</li>
      </ul>

      <h2>Applying the Rule to a $60,000 Salary</h2>
      <p>If you make $60,000 a year, your gross monthly income is $5,000. Under the 10% rule, your total car budget is $500 a month. If insurance and gas cost you $150 a month, that leaves $350 for the car payment itself.</p>

      <h2>Run Your Own Numbers</h2>
      <p>Every situation is unique. Your credit score drastically impacts the interest rate you'll receive, which changes your monthly payment.</p>
      <p>Use our <a href="/loans/auto-loan-calculator" class="text-blue-600 font-medium hover:underline">Auto Loan Calculator</a> to test different vehicle prices, down payments, and loan terms to see exactly what you can comfortably afford.</p>
    `
  },
  "maximize-401k-match": {
    title: "The 10% Rule: How to Maximize Your 401(k) Match",
    category: "Investing",
    publishDate: "2024-05-08",
    content: `
      <p>If your employer offers a 401(k) match and you aren't taking full advantage of it, you are literally leaving free money on the table. It is the single highest-return investment available to most workers.</p>

      <h2>Understanding the Match</h2>
      <p>A common employer match structure is <em>"50% of your contributions, up to 6% of your salary."</em></p>
      <p>This means if you earn $100,000 and contribute 6% ($6,000) to your 401(k), your employer will add an extra $3,000 to your account absolutely free. That is an immediate, guaranteed 50% return on your investment.</p>

      <h2>The Opportunity Cost of Skipping It</h2>
      <p>Let's say you decide to only contribute 3% instead of 6%. You save $3,000 yourself, but your employer only matches 50% of that ($1,500). You just missed out on $1,500 of free money this year.</p>
      <p>Over a 30-year career, assuming a standard 7% annual return, missing out on that $1,500 per year costs you over <strong>$140,000</strong> in retirement wealth due to lost compound interest.</p>

      <h2>Project Your Retirement Wealth</h2>
      <p>Want to see the massive impact of getting the full match over time? Use our <a href="/investing/401k-calculator" class="text-blue-600 font-medium hover:underline">401k Calculator</a> to project your nest egg based on your specific salary, contribution rate, and employer matching rules.</p>
    `
  }
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];
  
  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: \`\${post.title} – SmartTools Blog\`,
    description: post.content.substring(0, 160).replace(/<[^>]*>?/gm, '') + '...',
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-12 px-4">
      <div className="mb-8">
        <Link href="/blog" className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center mb-6">
          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Blog
        </Link>
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
          <span className="font-semibold text-blue-600 uppercase tracking-wider">{post.category}</span>
          <span>&bull;</span>
          <time dateTime={post.publishDate}>
            {new Date(post.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </time>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
          {post.title}
        </h1>
      </div>

      {/* Tailwind Typography prose class is perfect for blog content */}
      <div 
        className="prose prose-lg prose-slate max-w-none prose-a:text-blue-600 hover:prose-a:text-blue-800"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
