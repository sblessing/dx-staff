import type { Metadata } from 'next';
import { buildMetadata, siteConfig } from '@/lib/metadata';
import { JsonLd } from '@/components/layout/JsonLd';
import { Hero } from '@/components/sections/Hero';
import { TechMarqueeSection } from '@/components/sections/TechMarquee';
import { ValuePropsSection } from '@/components/sections/ValueProps';
import { ServicesSection } from '@/components/sections/Services';
import { WhyDXFSection } from '@/components/sections/WhyDXF';
import { TestimonialsSection } from '@/components/sections/Testimonials';
import { CTASection } from '@/components/sections/CTA';

export const metadata: Metadata = buildMetadata({
  alternates: { canonical: siteConfig.url },
});

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'DXF',
  url: siteConfig.url,
  description: siteConfig.description,
  provider: { '@id': `${siteConfig.url}/#organization` },
  serviceType: 'SAP BTP Consulting',
  areaServed: ['DE', 'AT', 'CH', 'NL', 'BE', 'SE', 'NO', 'DK', 'GB'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'SAP BTP Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'BTP Architecture & Governance' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Integration Suite Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CAP & Fiori Extension Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Copilot & SAP AI Core Extensions' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SuccessFactors Integration' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SAP BTP Migration & Modernization' } },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <Hero />
      <TechMarqueeSection />
      <ValuePropsSection />
      <ServicesSection />
      <WhyDXFSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
