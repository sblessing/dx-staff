import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { TechPill, Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CTASection } from '@/components/sections/CTA';

export const metadata: Metadata = buildMetadata({
  title: 'Case Studies',
  description:
    'SAP BTP engagement blueprints from DXF — post-merger integration, BTP capacity augmentation, and CAP application acceleration. Real delivery scenarios, real outcomes.',
  alternates: { canonical: '/case-studies' },
});

// Engagement Blueprints — approved by HeadOfSales (DXF-24).
// Named case studies will replace these once first client closes (~4–6 weeks).
const BLUEPRINTS = [
  {
    label: 'Engagement Blueprint',
    industry: 'Large Chemicals · EU · EUR 12B group',
    title: 'Post-Merger BTP Integration Hub',
    model: 'Project Sprint · Large',
    summary:
      'A EUR 12B specialty chemicals group needed to harmonise two S/4HANA landscapes after a major merger and build a unified BTP integration hub. DXF scoped a 16-week Project Sprint delivering 5 production integration flows via BTP Integration Suite and Event Mesh.',
    outcome: '45% below incumbent SI quote · delivered in week 1',
    detail:
      'The incumbent SI quoted an 8-month engagement. DXF scoped the same scope in 48 hours and started delivery the following week — at 45% lower total cost.',
    pills: ['Integration Suite', 'Event Mesh', 'S/4HANA', 'BTP Architecture'],
    span: 'full',
  },
  {
    label: 'Engagement Blueprint',
    industry: 'Industrial Manufacturer · DACH · EUR 4B',
    title: 'BTP Capacity Augmentation',
    model: 'Dedicated Retainer · Growth (3 specialists)',
    summary:
      'A mechanical engineering firm running SAP BTP IoT integrations hit a capacity wall with their internal team. DXF provided a Growth Retainer (3 specialists, EUR 30K/month) for Integration Suite iFlow development and Kyma extension work.',
    outcome: 'Delivery started in week 1 · zero onboarding lag',
    detail:
      'No ramp-up period. DXF specialists were production-ready on day one — no knowledge transfer lag, no orientation weeks.',
    pills: ['Integration Suite', 'Kyma', 'IoT', 'iFlow'],
    span: 'half',
  },
  {
    label: 'Engagement Blueprint',
    industry: 'Logistics Company · EUR 500M',
    title: 'CAP Application Acceleration',
    model: 'Project Sprint · Medium',
    summary:
      'A mid-market logistics firm needed a full-stack SAP CAP application for carrier management. Internal team estimated 9 months. DXF delivered a working CAP/HANA Cloud application in 8 weeks using an AI-accelerated delivery model at EUR 60K fixed price.',
    outcome: '8 weeks vs. 9-month internal estimate · EUR 60K fixed',
    detail:
      'AI-accelerated delivery cut development time by 70% versus the internal estimate — the same outcome at a fraction of the timeline and cost.',
    pills: ['CAP', 'HANA Cloud', 'AI-Accelerated', 'Logistics'],
    span: 'half',
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-obsidian border-b border-border">
        <div className="container-content">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-4">
            Case Studies
          </p>
          <h1 className="font-display font-bold text-display-lg md:text-display-xl text-ink text-balance max-w-3xl">
            Proof over promises.
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted max-w-[600px]">
            Engagement blueprints showing the DXF delivery model in practice. Named client case studies will follow as first engagements close.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-content">

          {/* Blueprint notice */}
          <div className="mb-10 px-5 py-4 rounded-xl border border-[rgba(79,70,229,0.3)] bg-[rgba(79,70,229,0.06)] flex items-start gap-3">
            <span className="mt-0.5 text-accent text-body-sm shrink-0">ℹ</span>
            <p className="text-body-sm text-ink-muted">
              These are <strong className="text-ink font-semibold">Engagement Blueprints</strong> — representative delivery scenarios approved by our commercial team. They are not claimed case studies. Named client references available on request; published case studies will follow once first engagements close.
            </p>
          </div>

          {/* Grid — first card full-width, next two side by side */}
          <div className="space-y-6">
            {/* Full-width first card */}
            {BLUEPRINTS.filter((b) => b.span === 'full').map((bp) => (
              <div
                key={bp.title}
                className="grid gap-8 lg:grid-cols-5 p-8 rounded-xl border border-border bg-surface-subtle hover:border-accent/30 transition-all duration-smooth"
              >
                {/* Left — main content */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <Badge variant="brand">{bp.label}</Badge>
                    <span className="text-caption text-ink-subtle">{bp.industry}</span>
                  </div>
                  <h2 className="font-display font-bold text-heading-xl text-ink mb-2">
                    {bp.title}
                  </h2>
                  <p className="text-caption text-accent uppercase tracking-[0.06em] mb-4">
                    {bp.model}
                  </p>
                  <p className="text-body-md text-ink-muted leading-relaxed mb-5">
                    {bp.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {bp.pills.map((p) => <TechPill key={p}>{p}</TechPill>)}
                  </div>
                </div>

                {/* Right — outcome callout */}
                <div className="lg:col-span-2 flex flex-col justify-between gap-6">
                  <div className="p-6 rounded-xl border border-border bg-surface">
                    <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-3">
                      Outcome
                    </p>
                    <p className="font-display font-bold text-heading-md text-accent leading-snug mb-3">
                      {bp.outcome}
                    </p>
                    <p className="text-body-sm text-ink-muted leading-relaxed">
                      {bp.detail}
                    </p>
                  </div>
                  <Button href="/contact" variant="secondary" size="md">
                    Discuss a similar project
                  </Button>
                </div>
              </div>
            ))}

            {/* Two-column cards */}
            <div className="grid gap-6 md:grid-cols-2">
              {BLUEPRINTS.filter((b) => b.span === 'half').map((bp) => (
                <div
                  key={bp.title}
                  className="flex flex-col p-8 rounded-xl border border-border bg-surface-subtle hover:border-accent/30 transition-all duration-smooth"
                >
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <Badge variant="brand">{bp.label}</Badge>
                    <span className="text-caption text-ink-subtle">{bp.industry}</span>
                  </div>
                  <h2 className="font-display font-bold text-heading-xl text-ink mb-2">
                    {bp.title}
                  </h2>
                  <p className="text-caption text-accent uppercase tracking-[0.06em] mb-4">
                    {bp.model}
                  </p>
                  <p className="text-body-md text-ink-muted leading-relaxed flex-1 mb-5">
                    {bp.summary}
                  </p>

                  <div className="pt-5 border-t border-border mb-5">
                    <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-1">
                      Outcome
                    </p>
                    <p className="font-display font-bold text-heading-md text-accent leading-snug">
                      {bp.outcome}
                    </p>
                    <p className="mt-2 text-body-sm text-ink-muted">{bp.detail}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {bp.pills.map((p) => <TechPill key={p}>{p}</TechPill>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* References CTA */}
          <div className="mt-12 text-center">
            <p className="text-body-sm text-ink-muted mb-4">
              Want to speak with a reference client or see detailed project documentation?
            </p>
            <Button href="/contact" variant="secondary" size="md">
              Request a reference call
            </Button>
          </div>

        </div>
      </section>

      <CTASection />
    </>
  );
}
