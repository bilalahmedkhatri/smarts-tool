import type {NextConfig} from 'next';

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
      // Legacy calculator flat URLs (permanent 301 to nested paths)
      { source: '/mortgage-calculator', destination: '/loans/mortgage-calculator', permanent: true },
      { source: '/refinance-calculator', destination: '/loans/refinance-calculator', permanent: true },
      { source: '/auto-loan-calculator', destination: '/loans/auto-loan-calculator', permanent: true },
      { source: '/personal-loan-calculator', destination: '/loans/personal-loan-calculator', permanent: true },
      { source: '/debt-consolidation-calculator', destination: '/loans/debt-consolidation-calculator', permanent: true },
      { source: '/student-loan-calculator', destination: '/loans/student-loan-forgiveness', permanent: true },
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

      // Legacy category archive URLs (previously from old CMS)
      { source: '/category/:id', destination: '/', permanent: true },

      // Legacy e-commerce product pages (no longer exist in app)
      { source: '/products/:product', destination: '/', permanent: true },

      // Legacy KYC page (now handled internally)
      { source: '/kyc', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
