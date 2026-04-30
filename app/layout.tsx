import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SettingsPanel from '@/components/SettingsPanel';
import { SettingsProvider } from '@/context/SettingsContext';
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://smarts-tool.vercel.app'),
  title: {
    default: 'SmartTools — Free Online Calculators',
    template: '%s | SmartTools'
  },
  description: 'Free online calculators for mortgage, salary tax, BMI, investments, and loan comparisons. Fast, accurate, and easy to use.',
  openGraph: {
    title: 'SmartTools — Free Online Calculators',
    description: 'Free calculators for mortgage, salary tax, BMI, investments, and loans.',
    url: 'https://smarts-tool.vercel.app',
    siteName: 'SmartTools',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'pXPMtvKec159OY5_wptGEzit49xu-ppD6Qhynq0RvFQ',
    other: {
      indexnow: '9262e3f53833446889f074d3209594e5',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-50 text-slate-900 font-sans flex flex-col min-h-screen" suppressHydrationWarning>
        <SettingsProvider>
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
          <SettingsPanel />
        </SettingsProvider>
        <Analytics />
      </body>
    </html>
  );
}
