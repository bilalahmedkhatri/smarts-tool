import type {NextConfig} from 'next';
import { verifiedContact } from './lib/site-contact';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  distDir: '.next',
  transpilePackages: ['motion'],
  async rewrites() {
    return {
      // Reject before rendering: loading boundaries can turn notFound() into a streamed 200.
      beforeFiles: verifiedContact ? [] : [{ source: '/contact-us', destination: '/_not-found' }],
      afterFiles: [],
      fallback: [],
    };
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
  async redirects() {
    return [
      // Preserve legacy blog links and query parameters at the English canonical base.
      { source: '/blog/:path*', destination: '/en/blog/:path*', permanent: true },
      {
        source: '/en/blog/how-to-calculate-mortgage-payments',
        destination: '/en/blog/mortgage-calculator-estimate-your-monthly-home-payments',
        permanent: true,
      },
      // Legacy calculator URLs (Next.js uses permanent 308 redirects).
      { source: '/mortgage-calculator', destination: '/loans/mortgage-calculator', permanent: true },
      { source: '/refinance-calculator', destination: '/loans/refinance-calculator', permanent: true },
      { source: '/auto-loan-calculator', destination: '/loans/auto-loan-calculator', permanent: true },
      { source: '/personal-loan-calculator', destination: '/loans/personal-loan-calculator', permanent: true },
      { source: '/debt-consolidation-calculator', destination: '/loans/debt-consolidation-calculator', permanent: true },
      { source: '/student-loan-calculator', destination: '/loans/student-loan-calculator', permanent: true },
      { source: '/loans/student-loan-forgiveness-calculator', destination: '/loans/student-loan-forgiveness', permanent: true },
      { source: '/credit-card-payoff-calculator', destination: '/credit/credit-card-payoff-calculator', permanent: true },
      { source: '/balance-transfer-calculator', destination: '/credit/balance-transfer-calculator', permanent: true },
      { source: '/credit-utilization-calculator', destination: '/credit/credit-utilization-calculator', permanent: true },
      { source: '/retirement-calculator', destination: '/investing/retirement-calculator', permanent: true },
      { source: '/compound-interest-calculator', destination: '/investing/compound-interest-calculator', permanent: true },
      { source: '/401k-calculator', destination: '/investing/401k-calculator', permanent: true },
      { source: '/roth-ira-calculator', destination: '/investing/roth-ira-calculator', permanent: true },
      { source: '/dividend-calculator', destination: '/investing/dividend-calculator', permanent: true },
      { source: '/income-tax-calculator', destination: '/tax/income-tax-calculator', permanent: true },
      { source: '/paycheck-calculator', destination: '/tax/paycheck-calculator', permanent: true },
      { source: '/capital-gains-tax-calculator', destination: '/tax/capital-gains-tax-calculator', permanent: true },

      { source: '/salary-tax', destination: '/tax/income-tax-calculator', permanent: true },
      { source: '/bmi', destination: '/health-tools/bmi', permanent: true },
      { source: '/investment', destination: '/investing/compound-interest-calculator', permanent: true },
      { source: '/loan-comparison', destination: '/loans/loan-comparison', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
      // Retired products, categories and KYC have no equivalent: retain real 404s.
    ];
  },
};

export default nextConfig;
