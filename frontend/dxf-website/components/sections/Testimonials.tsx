'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

// Placeholder testimonials — replace with real quotes before launch
const TESTIMONIALS = [
  {
    quote:
      'DXF scoped and delivered our Integration Suite overhaul in three weeks. What our SI estimated at six months, they shipped in twenty days.',
    name: 'Head of Architecture',
    company: 'DACH Manufacturing Group',
    initials: 'HA',
  },
  {
    quote:
      'Named accountability on every task. No ambiguity, no surprises on the invoice. That alone puts them in a different category from every other SAP partner we\'ve tried.',
    name: 'SAP CoE Lead',
    company: 'Benelux Retail Enterprise',
    initials: 'SL',
  },
  {
    quote:
      'The AI document extraction PoC became production in six weeks. I\'ve worked with SAP AI Core for two years and never seen a deployment that fast.',
    name: 'CTO',
    company: 'Nordic Financial Services',
    initials: 'CT',
  },
];

const BOTTOM_STATS = [
  { value: '€12M+', label: 'SAP BTP value delivered' },
  { value: '40+',   label: 'Client engagements' },
  { value: '7',     label: 'Countries served' },
];

export function TestimonialsSection() {
  const ref        = useRef<HTMLDivElement>(null);
  const inView     = useInView(ref, { once: true, margin: '-80px' });
  const statsRef   = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });

  return (
    <Section>
      <SectionHeader
        eyebrow="Clients"
        title="What SAP teams say."
        align="center"
      />

      <div ref={ref} className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map(({ quote, name, company, initials }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col p-8 rounded-xl border border-border bg-surface-subtle"
          >
            <Quote size={28} className="text-accent/30 mb-4 shrink-0" />
            <p className="text-body-md italic text-ink-muted leading-relaxed flex-1">
              &ldquo;{quote}&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent font-display font-bold text-white text-caption shrink-0">
                {initials}
              </div>
              <div>
                <p className="text-body-sm font-semibold text-ink">{name}</p>
                <p className="text-caption text-ink-subtle">{company}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom stats row */}
      <div
        ref={statsRef}
        className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16 pt-10 border-t border-border"
      >
        {BOTTOM_STATS.map(({ value, label }, i) => (
          <motion.div
            key={label}
            className="text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-display font-extrabold text-heading-xl text-ink">
              <AnimatedCounter value={value} duration={1.5} />
            </p>
            <p className="mt-1 text-caption text-ink-subtle uppercase tracking-[0.06em]">{label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
