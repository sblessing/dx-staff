import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/ui/Section';
import { TechPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CTASection } from '@/components/sections/CTA';

export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description:
    'Full-stack SAP BTP delivery — architecture, Integration Suite, CAP extensions, AI extensions, SuccessFactors, and migration. Fixed-scope, named accountability.',
  alternates: { canonical: '/services' },
});

const SERVICES = [
  {
    id: 'btp-architecture',
    eyebrow: 'Foundation',
    title: 'BTP Architecture & Governance',
    description:
      'We design SAP BTP landscapes that scale with your business — from cloud strategy through runtime topology. Integration Suite, Cloud Foundry, Kyma, and beyond.',
    deliverables: [
      'BTP tenant and sub-account design',
      'Integration Suite reference architecture',
      'Kyma / Kubernetes workload design',
      'API gateway and mediation layer',
      'Connectivity, SSO, and identity integration',
      'Disaster recovery and multi-region patterns',
    ],
    pills: ['Integration Suite', 'Kyma', 'Cloud Foundry', 'BTP Cockpit', 'SAP Gateway'],
  },
  {
    id: 'integration-suite',
    eyebrow: 'Connectivity',
    title: 'Integration Suite',
    description:
      'Connect SAP to your entire landscape. Event-driven, API-first integrations that are maintainable, observable, and upgrade-safe.',
    deliverables: [
      'Cloud Platform Integration (CPI) iFlow development',
      'Event Mesh and SAP Integration Advisor',
      'OData / REST API design and implementation',
      'Third-party connector development',
      'Migration from PI/PO to Cloud Integration',
      'Monitoring and alerting setup',
    ],
    pills: ['CPI', 'Event Mesh', 'OData', 'REST', 'PI/PO Migration'],
  },
  {
    id: 'extensions',
    eyebrow: 'Extensibility',
    title: 'CAP & Fiori Extension Development',
    description:
      'Side-by-side and in-app extensions built with CAP, SAPUI5, and Fiori Elements. Upgrade-safe by design — we extend SAP without coupling to core.',
    deliverables: [
      'CAP (Node.js / Java) application development',
      'SAPUI5 and Fiori Elements custom apps',
      'BTP Workzone digital workplace portals',
      'Mobile-first extensions via MDK',
      'Workflow and approval process extensions',
    ],
    pills: ['CAP', 'SAPUI5', 'Fiori Elements', 'BTP Workzone', 'MDK'],
  },
  {
    id: 'ai-layers',
    eyebrow: 'Intelligence',
    title: 'AI Copilot & Launchpad Extensions',
    description:
      'Embed AI into your SAP processes — document understanding, predictive workflows, and GenAI automation. Production-grade from day one.',
    deliverables: [
      'SAP AI Core deployment and lifecycle management',
      'SAP AI Launchpad model management',
      'Document information extraction (DIE)',
      'GenAI process automation with LLM orchestration',
      'RAG pipelines over SAP data',
      'AI Copilot integration with BTP workloads',
    ],
    pills: ['SAP AI Core', 'AI Launchpad', 'GenAI', 'RAG', 'Document AI'],
  },
  {
    id: 'successfactors',
    eyebrow: 'HR Integration',
    title: 'SuccessFactors Integration',
    description:
      'SF ↔ S/4HANA and third-party HR integrations built to run reliably at enterprise scale — Employee Central, Payroll, Recruiting.',
    deliverables: [
      'Employee Central ↔ S/4HANA sync',
      'Payroll integration and validation',
      'Recruiting and onboarding flows',
      'Third-party HRMS connectors',
      'SF OData API development',
    ],
    pills: ['SuccessFactors', 'Employee Central', 'Payroll', 'CPI', 'OData'],
  },
  {
    id: 'migration',
    eyebrow: 'Modernization',
    title: 'Migration & Modernization',
    description:
      'PI/PO to Cloud Integration, on-prem extensions to CAP, custom ABAP to BTP. We migrate without regressions.',
    deliverables: [
      'PI/PO → Cloud Integration assessment and migration',
      'ABAP custom code → CAP/BTP equivalents',
      'Legacy integration pattern refactoring',
      'BTP adoption roadmap and phased migration',
      'Technical debt audit',
    ],
    pills: ['PI/PO', 'ABAP', 'CAP', 'Cloud Integration', 'Assessment'],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-obsidian border-b border-border">
        <div className="container-content">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-4">
            Services
          </p>
          <h1 className="font-display font-bold text-display-lg md:text-display-xl text-ink text-balance max-w-3xl">
            What We Build
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted max-w-[600px]">
            Full-stack BTP delivery — architecture through go-live.
          </p>
        </div>
      </section>

      {/* Service detail sections — alternating layout */}
      {SERVICES.map((svc, i) => (
        <Section
          key={svc.id}
          id={svc.id}
          variant={i % 2 === 0 ? 'default' : 'subtle'}
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Text */}
            <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
              <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-3">
                {svc.eyebrow}
              </p>
              <h2 className="font-display font-bold text-display-md text-ink mb-4 text-balance">
                {svc.title}
              </h2>
              <p className="text-body-lg text-ink-muted leading-relaxed mb-6">
                {svc.description}
              </p>
              <Button href="/contact" variant="secondary" size="md">
                Scope this service
              </Button>
            </div>

            {/* Deliverables + tech pills */}
            <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
              <div className="p-8 rounded-xl border border-border bg-surface-subtle">
                <p className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-5">
                  Deliverables
                </p>
                <ul className="space-y-3 mb-6">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-body-sm text-ink-muted">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                  {svc.pills.map((p) => (
                    <TechPill key={p}>{p}</TechPill>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CTASection />
    </>
  );
}
