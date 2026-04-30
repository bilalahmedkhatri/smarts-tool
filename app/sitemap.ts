import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://smarts-tool.vercel.app';

  const routes = [
    // Root / Mortgage
    { url: '', priority: 1.0, changeFrequency: 'monthly' as const },
    
    // Loans
    { url: '/loans/mortgage-calculator', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/loans/auto-loan-calculator', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/loans/personal-loan-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/refinance-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/loan-comparison', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/debt-consolidation-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/debt-to-income-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/611-credit-score-auto-loan-calculator', priority: 0.7, changeFrequency: 'monthly' as const },
    
    // Student Loans
    { url: '/loans/student-loan-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/student-loan-forgiveness', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/student-loan-forgiveness-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/loans/student-loan-refinance', priority: 0.8, changeFrequency: 'monthly' as const },
    
    // Credit
    { url: '/credit/credit-card-payoff-calculator', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/credit/balance-transfer-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/credit/credit-score-loan-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/credit/credit-utilization-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    
    // Tax
    { url: '/tax/income-tax-calculator', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/tax/capital-gains-tax-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/tax/paycheck-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    
    // Investing
    { url: '/investing/retirement-calculator', priority: 0.9, changeFrequency: 'monthly' as const },
    { url: '/investing/401k-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/investing/compound-interest-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/investing/dividend-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/investing/roth-ira-calculator', priority: 0.8, changeFrequency: 'monthly' as const },
    
    // Health
    { url: '/health-tools/bmi', priority: 0.8, changeFrequency: 'monthly' as const },

    // Legal
    { url: '/privacy', priority: 0.3, changeFrequency: 'monthly' as const },
    { url: '/terms', priority: 0.3, changeFrequency: 'monthly' as const },
    { url: '/disclaimer', priority: 0.3, changeFrequency: 'monthly' as const },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${baseUrl}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
