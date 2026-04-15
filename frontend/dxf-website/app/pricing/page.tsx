import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { buildMetadata } from '@/lib/metadata';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { CTASection } from '@/components/sections/CTA';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Transparent SAP BTP pricing — On-Demand Flex from EUR 165/hr, fixed-scope Project Sprints, and Dedicated Retainer packages from EUR 11,000/month. No surprises.',
  alternates: { canonical: '/pricing' },
});

// Pricing confirmed by HeadOfSales (DXF-24)
const STEPS = [
  { n: '01', label: 'Submit brief',            detail: 'Fill in our short scoping form' },
  { n: '02', label: 'Receive fixed-scope doc', detail: 'Within 48 hours, guaranteed' },
  { n: '03', label: 'Approve and start',       detail: 'Sign off — we begin immediately' },
];

const FAQ_ITEMS = [
  {
    q: 'What is fixed-scope delivery?',
    a: 'We define the deliverable, timeline, and price upfront — before a single line of code is written. If it\'s in the scope doc, it ships. No change requests, no invoice surprises.',
  },
  {
    q: 'What if requirements change mid-project?',
    a: 'Minor scope adjustments (≤15%) are handled within the agreed budget. Material changes result in a new scope doc — you approve the cost before we proceed.',
  },
  {
    q: 'How does On-Demand Flex billing work?',
    a: 'You commit to a 20-hour monthly minimum. We log hours transparently and invoice monthly. There\'s no fixed end date — cancel with 30 days\' notice.',
  },
  {
    q: 'What\'s the minimum Retainer commitment?',
    a: 'Three months. Annual contracts get an 8–10% discount. The Starter Retainer (1 specialist, EUR 11,000/month) is a good entry point for teams that need ongoing BTP capacity without a project scope.',
  },
  {
    q: 'Do you work with public sector clients?',
    a: 'Yes. We\'ve delivered for public sector SAP teams across DACH and Nordics and can work within procurement frameworks.',
  },
  {
    q: 'Can we use DXF alongside an existing SAP partner?',
    a: 'Absolutely. We regularly work as a specialist team alongside larger SIs — we focus on BTP-specific deliverables while your SI handles broader rollout.',
  },
  {
    q: 'Do you offer SLAs?',
    a: 'SLAs for response time and delivery milestones are available on Dedicated Retainer engagements. Project Sprints include a delivery timeline guarantee in the scope document.',
  },
  {
    q: 'What currencies do you invoice in?',
    a: 'EUR by default. USD and GBP available on request.',
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-obsidian border-b border-border">
        <div className="container-content">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-4">
            Pricing
          </p>
          <h1 className="font-display font-bold text-display-lg md:text-display-xl text-ink text-balance max-w-3xl">
            Transparent pricing. No surprises.
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted max-w-[560px]">
            Three engagement models. All with named experts, full transparency, and no T&amp;M guesswork.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 border-b border-border bg-surface-subtle">
        <div className="container-content">
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map(({ n, label, detail }) => (
              <div key={n} className="flex items-start gap-4">
                <span className="font-display font-extrabold text-display-md text-accent/30 leading-none shrink-0">
                  {n}
                </span>
                <div>
                  <p className="font-display font-semibold text-heading-md text-ink">{label}</p>
                  <p className="mt-1 text-body-sm text-ink-muted">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="section-padding bg-surface">
        <div className="container-content">
          <div className="grid gap-6 lg:grid-cols-3">

            {/* ── Tier 1: On-Demand Flex ── */}
            <div className="flex flex-col p-8 rounded-xl border border-border bg-surface-subtle">
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-3">
                On-Demand Flex
              </p>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="font-display font-extrabold text-display-md text-ink">EUR 165</span>
                <span className="text-body-sm text-ink-muted">/hour</span>
              </div>
              <p className="text-body-sm text-accent mb-4">Ad-hoc support, POCs, testing DXF</p>
              <p className="text-body-sm text-ink-muted leading-relaxed mb-6 flex-1">
                Flexible hourly access to senior BTP expertise. No scope doc required. Start immediately, cancel anytime.
              </p>
              <ul className="space-y-2.5 mb-8">
                {[
                  '20-hour monthly minimum',
                  'No fixed commitment — cancel anytime',
                  'Named senior specialist',
                  'Monthly invoicing, transparent hours',
                  'Ideal for POCs and ad-hoc tasks',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-body-sm text-ink-muted">
                    <Check size={14} className="text-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="secondary" size="md" className="w-full justify-center">
                Get started
              </Button>
            </div>

            {/* ── Tier 2: Project Sprint — HIGHLIGHTED ── */}
            <div className="relative flex flex-col p-8 rounded-xl border border-accent bg-[rgba(79,70,229,0.06)] shadow-glow">
              <Badge variant="brand" className="absolute -top-3 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-3">
                Project Sprint
              </p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-body-sm text-ink-muted">from</span>
                <span className="font-display font-extrabold text-display-md text-ink">EUR 20,000</span>
              </div>
              <p className="text-body-sm text-accent mb-4">Defined-scope BTP implementations</p>
              <p className="text-body-sm text-ink-muted leading-relaxed mb-5">
                Fixed-scope, fixed-price delivery for BTP go-live workstreams. Named lead, timeline guarantee, 30/30/40 payment milestones.
              </p>

              {/* Scale table */}
              <div className="rounded-lg border border-border overflow-hidden mb-6">
                <div className="grid grid-cols-3 bg-surface-overlay text-label font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                  <div className="px-3 py-2">Scale</div>
                  <div className="px-3 py-2 border-l border-border">Investment</div>
                  <div className="px-3 py-2 border-l border-border">Timeline</div>
                </div>
                {[
                  { scale: 'Small',  price: '€20–40k', timeline: '4–8 wks · 1 specialist' },
                  { scale: 'Medium', price: '€40–100k', timeline: '8–16 wks · 2–3 specialists' },
                  { scale: 'Large',  price: '€100k+',  timeline: 'Custom scope & team' },
                ].map(({ scale, price, timeline }, i) => (
                  <div
                    key={scale}
                    className={`grid grid-cols-3 text-body-sm ${i % 2 === 0 ? 'bg-surface-subtle' : 'bg-surface'}`}
                  >
                    <div className="px-3 py-2.5 font-medium text-ink">{scale}</div>
                    <div className="px-3 py-2.5 text-ink-muted border-l border-border">{price}</div>
                    <div className="px-3 py-2.5 text-ink-subtle border-l border-border text-[12px]">{timeline}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5 mb-8">
                {[
                  'Fixed price — scope doc before start',
                  '30 / 30 / 40 payment milestones',
                  'Named lead + QA engineer',
                  'Architecture documentation included',
                  'Hypercare period post-delivery',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-body-sm text-ink-muted">
                    <Check size={14} className="text-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="/contact" size="md" className="w-full justify-center">
                Scope a project
              </Button>
            </div>

            {/* ── Tier 3: Dedicated Retainer ── */}
            <div className="flex flex-col p-8 rounded-xl border border-border bg-surface-subtle">
              <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-3">
                Dedicated Retainer
              </p>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-body-sm text-ink-muted">from</span>
                <span className="font-display font-extrabold text-display-md text-ink">EUR 11,000</span>
                <span className="text-body-sm text-ink-muted">/mo</span>
              </div>
              <p className="text-body-sm text-accent mb-4">Ongoing BTP development programmes</p>
              <p className="text-body-sm text-ink-muted leading-relaxed mb-5">
                A dedicated BTP delivery pod embedded in your roadmap. Monthly allocation, 3-month minimum, SLA-backed.
              </p>

              {/* Packages table */}
              <div className="rounded-lg border border-border overflow-hidden mb-6">
                <div className="grid grid-cols-3 bg-surface-overlay text-label font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                  <div className="px-3 py-2">Package</div>
                  <div className="px-3 py-2 border-l border-border">Team</div>
                  <div className="px-3 py-2 border-l border-border">Price/mo</div>
                </div>
                {[
                  { pkg: 'Starter', team: '1 specialist', price: 'EUR 11,000' },
                  { pkg: 'Growth',  team: '3 specialists', price: 'EUR 30,000' },
                  { pkg: 'Scale',   team: '5+ specialists', price: 'EUR 46,000+' },
                ].map(({ pkg, team, price }, i) => (
                  <div
                    key={pkg}
                    className={`grid grid-cols-3 text-body-sm ${i % 2 === 0 ? 'bg-surface-subtle' : 'bg-surface'}`}
                  >
                    <div className="px-3 py-2.5 font-medium text-ink">{pkg}</div>
                    <div className="px-3 py-2.5 text-ink-muted border-l border-border">{team}</div>
                    <div className="px-3 py-2.5 text-ink-muted border-l border-border text-[12px]">{price}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5 mb-8">
                {[
                  '3-month minimum commitment',
                  '8–10% discount on annual contracts',
                  'SLA for response & delivery milestones',
                  'Monthly roadmap planning session',
                  'Priority access to new DXF capabilities',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-body-sm text-ink-muted">
                    <Check size={14} className="text-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant="secondary" size="md" className="w-full justify-center">
                Talk to us
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-surface-subtle border-t border-border">
        <div className="container-content max-w-[720px]">
          <h2 className="font-display font-bold text-display-md text-ink mb-10">
            Frequently asked questions
          </h2>
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
