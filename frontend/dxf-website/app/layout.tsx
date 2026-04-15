import type { Metadata } from 'next';
import { fontDisplay, fontSans, fontMono } from '@/lib/fonts';
import { buildMetadata, siteConfig } from '@/lib/metadata';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { MotionProvider } from '@/components/layout/MotionProvider';
import './globals.css';

const orgSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: 'DXF',
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
      description: siteConfig.description,
      email: 'hello@dxf.io',
      sameAs: ['https://linkedin.com/company/dxf'],
      areaServed: ['DE', 'AT', 'CH', 'NL', 'BE', 'SE', 'NO', 'DK', 'GB'],
      knowsAbout: [
        'SAP BTP', 'SAP Integration Suite', 'SAP CAP', 'SAP Kyma',
        'SAP AI Core', 'SuccessFactors', 'SAP Fiori', 'SAPUI5',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { '@id': `${siteConfig.url}/#organization` },
      inLanguage: 'en-US',
    },
  ],
};

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col bg-surface text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {/* Skip to main content — keyboard / screen-reader navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-accent focus:text-white focus:text-body-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <Nav />
          <main id="main-content" className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
