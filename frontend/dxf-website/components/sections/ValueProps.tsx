'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Zap, ShieldCheck } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { TiltCard } from '@/components/ui/TiltCard';

const PILLARS = [
  {
    icon: Target,
    title: 'Precision',
    body: 'Every engagement is scoped with surgical accuracy. We define the deliverable before we start — no scope creep, no vague timelines.',
  },
  {
    icon: Zap,
    title: 'Speed',
    body: 'BTP-native from day one. We cut ramp-up time from weeks to hours and deliver working solutions within days, not quarters.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability',
    body: 'Named experts. Fixed price. We own the outcome — not just the effort. If it\'s in scope, it ships.',
  },
];

const cardVariants = {
  hidden:  { opacity: 0, y: 28, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function ValuePropsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <Section variant="subtle">
      <SectionHeader
        eyebrow="Why DXF"
        title="Not a consultancy. Not a recruiter. The third option."
        align="center"
      />
      <div ref={ref} className="grid gap-6 md:grid-cols-3" style={{ perspective: '1000px' }}>
        {PILLARS.map(({ icon: Icon, title, body }, i) => (
          <TiltCard
            key={title}
            custom={i}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={cardVariants}
            maxTilt={5}
            className="group flex flex-col p-8 rounded-xl border border-border bg-surface hover:border-accent/40 hover:shadow-glow-sm transition-colors duration-smooth"
          >
            {/* Icon container */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[rgba(79,70,229,0.12)] border border-[rgba(79,70,229,0.2)] group-hover:bg-[rgba(79,70,229,0.18)] transition-colors duration-fast">
              <Icon size={22} className="text-accent" />
            </div>
            <h3 className="font-display font-semibold text-heading-xl text-ink mb-2">
              {title}
            </h3>
            <p className="text-body-md text-ink-muted leading-relaxed">{body}</p>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
