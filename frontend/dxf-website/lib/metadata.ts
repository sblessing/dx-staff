import type { Metadata } from 'next';

export const siteConfig = {
  name: 'DXF',
  fullName: 'DXF — AI-Powered SAP BTP Talent',
  tagline: 'Precision. Speed. Accountability.',
  description:
    'Elite SAP BTP specialists for architecture, integrations, CAP extensions, and AI layers. Named experts, fixed scope, zero overruns. DACH · Benelux · Nordics · UK.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dxf.io',
  ogImage: '/og-default.png',
  twitter: '@dxfio',
  locale: 'en_US',
};

export function buildMetadata(overrides: Partial<Metadata> = {}): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} — ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
      'SAP BTP',
      'SAP integration',
      'SAP BTP consulting',
      'AI SAP',
      'SAP architecture',
      'SAP CoE',
      'BTP extension',
      'DACH SAP consulting',
    ],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: siteConfig.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.fullName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
      creator: siteConfig.twitter,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: siteConfig.url,
    },
    ...overrides,
  };
}
