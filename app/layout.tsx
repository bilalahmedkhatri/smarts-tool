import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SettingsPanel from '@/components/SettingsPanel';
import { SettingsProvider } from '@/context/SettingsContext';
import { Analytics } from "@vercel/analytics/next"
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.e-sahulat.com'),
  title: {
    default: 'SmartTools by E-Sahulat - Free Financial Calculators',
    template: '%s | SmartTools'
  },
  description: 'Free online financial calculators for mortgage, salary tax, loans, retirement, and investing. Fast, benchmarked, and easy to use.',
  openGraph: {
    title: 'SmartTools by E-Sahulat - Free Financial Calculators',
    description: 'Free calculators for mortgage, salary tax, BMI, investments, and loans.',
    url: 'https://www.e-sahulat.com',
    siteName: 'SmartTools by E-Sahulat',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/og-image.svg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SmartTools by E-Sahulat - Free Financial Calculators',
    description: 'Free calculators for mortgage, salary tax, BMI, investments, and loans.',
    images: ['/og-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/logo.svg',
  },
  verification: {
    google: 'pXPMtvKec159OY5_wptGEzit49xu-ppD6Qhynq0RvFQ',
    other: {
      indexnow: '9262e3f53833446889f074d3209594e5',
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.e-sahulat.com/#organization",
      "name": "SmartTools by E-Sahulat",
      "alternateName": ["SmartTools", "E-Sahulat SmartTools"],
      "url": "https://www.e-sahulat.com",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://www.e-sahulat.com/#logo",
        "url": "https://www.e-sahulat.com/logo.svg",
        "caption": "SmartTools"
      },
      "description": "Financial calculators and educational decision-support tools for mortgage, loans, tax, and investing."
    },
    {
      "@type": "WebSite",
      "@id": "https://www.e-sahulat.com/#website",
      "url": "https://www.e-sahulat.com",
      "name": "SmartTools by E-Sahulat",
      "alternateName": "SmartTools",
      "publisher": {
        "@id": "https://www.e-sahulat.com/#organization"
      },
      "inLanguage": "en-US"
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-P767ZMJD');
          `}
        </Script>
        {/* Ahrefs Analytics */}
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="SWvGEKQyf1zvNYiN/1UKYw"
          async
          strategy="afterInteractive"
        />

        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-JXQH6T7HTP" />
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-JXQH6T7HTP');
          `}
        </script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "x2eylvx9vo");
          `}
        </Script>

        {/* Global Organization & WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="bg-slate-50 text-slate-900 font-sans flex flex-col min-h-screen" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P767ZMJD"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}>
          </iframe>
        </noscript>

        <SettingsProvider>
          <Header />
          <main className="flex-1 w-full max-w-7xl px-4 mx-auto py-8 sm:px-6">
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
