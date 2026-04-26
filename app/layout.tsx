import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Free Mortgage Calculator | Calculate Monthly Payments',
    template: '%s | Mortgage Master'
  },
  description: 'Easily calculate your monthly mortgage payment including principal, interest, taxes, and insurance. See your amortization schedule instantly.',
  openGraph: {
    title: 'Free Mortgage Calculator',
    description: 'Calculate your true monthly mortgage payment costs in seconds.',
    url: 'https://mortgage-master.vercel.app',
    siteName: 'Mortgage Master',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-50 text-slate-900 font-sans flex flex-col min-h-screen" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
