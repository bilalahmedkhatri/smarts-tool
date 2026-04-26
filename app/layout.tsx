import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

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
        <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight">SmartCalc<span className="text-blue-600">Mortgage</span></span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="text-blue-600">Calculator</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Amortization</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Rates</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Refinance</a>
          </nav>
          <button className="bg-blue-600 text-white px-4 py-2 rounded font-semibold text-sm hover:bg-blue-700 transition-colors shadow-sm hidden sm:block">
            Compare Rates
          </button>
        </header>

        {children}

        <footer className="mt-auto pt-4 pb-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center px-4 sm:px-8 bg-white text-slate-400">
          <div className="flex gap-4 mb-2 sm:mb-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600">Mortgage Guide</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600">Credit Scores</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-slate-600">Privacy Policy</span>
          </div>
          <div className="text-[10px] text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} SmartCalc Mortgage Systems. All Rights Reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
