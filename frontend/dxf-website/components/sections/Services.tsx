'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  GitMerge, Layers, Brain, Cpu, ArrowRight,
} from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { TechPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/TiltCard';

const SERVICES = [
  {
    id: 'btp-architecture',
    icon: Layers,
    title: 'BTP Architecture & Governance',
    description: 'Design scalable SAP BTP landscapes from tenant topology through runtime. Integration Suite, Kyma, Cloud Foundry — built for performance, not demos.',
    pills: ['Integration Suite', 'Kyma', 'Cloud Foundry', 'BTP Cockpit'],
  },
  {
    id: 'integration-suite',
    icon: GitMerge,
    title: 'Integration Suite',
    description: 'Connect SAP to anything. iFlows, event meshes, APIs. We eliminate integration debt at the source, not the symptom.',
    pills: ['CPI / iFlow', 'Event Mesh', 'OData', 'REST APIs'],
  },
  {
    id: 'extensions',
    icon: Cpu,
    title: 'Extension Development',
    description: 'Side-by-side CAP applications and Fiori apps that survive upgrades. We extend SAP without coupling to core.',
    pills: ['CAP', 'SAPUI5', 'Fiori Elements', 'BTP Workzone'],
  },
  {
    id: 'ai-layers',
    icon: Brain,
    title: 'AI Copilot & Extensions',
    description: 'Embed AI into SAP processes — document intelligence, GenAI workflows, predictive automation. Production-grade, not PoCs.',
    pills: ['SAP AI Core', 'AI Launchpad', 'GenAI', 'RAG on SAP'],
  },
  {
    id: 'successfactors',
    icon: ArrowRight,
    title: 'SuccessFactors Integration',
    description: 'SF ↔ S/4HANA and third-party HR integrations. Employee Central, Payroll, Recruiting — end to end.',
    pills: ['Employee Central', 'Payroll', 'Recruiting', 'Boomi / CPI'],
  },
  {
    id: 'migration',
    icon: ArrowRight,
    title: 'Migration & Modernization',
    description: 'PI/PO to Cloud Integration, on-prem extensions to CAP, custom ABAP to BTP. We migrate without regressions.',
    pills: ['PI/PO → CPI', 'ABAP → CAP', 'SAP BTP Migration', 'Assessment'],
  },
];

const cardVariants = {
  hidden:  { opacity: 0, y: 24, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ServicesSection() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Section id="services">
      <SectionHeader
        eyebrow="What we build"
        title="The full BTP stack, end to end."
        description="We don't sell bench capacity. We deliver scoped outcomes — on time, on spec, with accountability at every step."
      />

      <div
        ref={ref}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        style={{ perspective: '1200px' }}
      >
        {SERVICES.map(({ id, icon: Icon, title, description, pills }, i) => (
          <TiltCard
            key={id}
            id={id}
            custom={i}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={cardVariants}
            maxTilt={5}
            className="group flex flex-col p-8 rounded-xl border border-border bg-surface-subtle hover:border-accent/40 hover:shadow-glow-sm transition-colors duration-smooth"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[rgba(79,70,229,0.12)] border border-[rgba(79,70,229,0.2)] group-hover:bg-[rgba(79,70,229,0.18)] transition-colors">
              <Icon size={22} className="text-accent" />
            </div>
            <h3 className="font-display font-semibold text-heading-md text-ink mb-2 flex-shrink-0">
              {title}
            </h3>
            <p className="text-body-sm text-ink-muted leading-relaxed flex-1 mb-4">
              {description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {pills.map((p) => (
                <TechPill key={p}>{p}</TechPill>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button href="/services" variant="secondary" size="lg">
          Explore all services
        </Button>
      </div>
    </Section>
  );
}
