import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { WhyDXFSection } from '@/components/sections/WhyDXF';
import { CTASection } from '@/components/sections/CTA';

export const metadata: Metadata = buildMetadata({
  title: 'Why DXF',
  description:
    'DXF vs. Big 4 and freelancers — 48-hour scoping, 94% on-time delivery, 100% BTP-certified team. Named accountability that neither alternative can offer.',
  alternates: { canonical: '/why-dxf' },
});

export default function WhyDXFPage() {
  return (
    <>
      <section className="pt-32 pb-16 bg-brand-obsidian border-b border-border">
        <div className="container-content">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-4">
            Why DXF
          </p>
          <h1 className="font-display font-bold text-display-lg md:text-display-xl text-ink text-balance max-w-3xl">
            Why DXF beats the Big 4 and the freelancer market.
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted max-w-[600px]">
            Neither is built for what SAP BTP teams actually need.
          </p>
        </div>
      </section>
      <WhyDXFSection />
      <CTASection />
    </>
  );
}
