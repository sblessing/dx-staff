'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Minus } from 'lucide-react';
import { Section, SectionHeader } from '@/components/ui/Section';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

const STATS = [
  { value: '48h',   label: 'Average scoping response' },
  { value: '94%',   label: 'On-time delivery' },
  { value: '100%',  label: 'BTP-certified team' },
  { value: '0',     label: 'Projects abandoned mid-engagement' },
];

const MATRIX = [
  {
    feature: 'Scoping speed',
    big4: 'Weeks',
    freelancer: 'Days',
    dxf: '48 hours',
  },
  {
    feature: 'Named accountability',
    big4: false,
    freelancer: 'Sometimes',
    dxf: true,
  },
  {
    feature: 'Fixed-price delivery',
    big4: false,
    freelancer: false,
    dxf: true,
  },
  {
    feature: 'BTP specialization',
    big4: 'Generalist',
    freelancer: 'Variable',
    dxf: '100% BTP',
  },
  {
    feature: 'Team continuity',
    big4: 'High turnover',
    freelancer: 'Single PoF',
    dxf: 'Dedicated pod',
  },
  {
    feature: 'Enterprise compliance',
    big4: true,
    freelancer: false,
    dxf: true,
  },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true)  return <Check size={16} className="text-[#22C55E] mx-auto" />;
  if (value === false) return <Minus size={14} className="text-ink-subtle mx-auto opacity-50" />;
  return <span>{value}</span>;
}

export function WhyDXFSection() {
  const statsRef    = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });

  return (
    <Section id="why-dxf" variant="subtle">
      <SectionHeader
        eyebrow="Why DXF"
        title="Neither Big 4 nor freelancer cuts it."
        description="Big 4 brings overhead and generalists. Freelancers bring risk and single points of failure. DXF is the third option."
      />

      {/* Stat cards */}
      <div
        ref={statsRef}
        className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-12"
      >
        {STATS.map(({ value, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={statsInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 rounded-xl border border-border bg-gradient-to-br from-surface-subtle to-surface-raised"
          >
            <p className="font-display font-extrabold text-display-md tracking-tight text-ink">
              <AnimatedCounter value={value} duration={1.6} />
            </p>
            <p className="mt-1 text-label font-semibold uppercase tracking-[0.08em] text-accent">
              {label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Comparison matrix */}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-body-sm min-w-[640px]">
          <thead>
            <tr className="bg-surface-overlay border-b border-border">
              <th className="text-left px-5 py-4 font-semibold text-ink-subtle w-1/4">
                Feature
              </th>
              <th className="text-center px-5 py-4 font-semibold text-ink-muted">Big 4</th>
              <th className="text-center px-5 py-4 font-semibold text-ink-muted">Freelancer</th>
              <th className="text-center px-5 py-4 font-bold text-accent bg-[rgba(79,70,229,0.08)]">
                DXF ✓
              </th>
            </tr>
          </thead>
          <tbody>
            {MATRIX.map((row, i) => (
              <tr
                key={row.feature}
                className={cn(
                  'border-b border-border last:border-0',
                  i % 2 === 0 ? 'bg-surface' : 'bg-surface-subtle',
                )}
              >
                <td className="px-5 py-4 font-medium text-ink">{row.feature}</td>
                <td className="px-5 py-4 text-center text-ink-muted"><Cell value={row.big4} /></td>
                <td className="px-5 py-4 text-center text-ink-muted"><Cell value={row.freelancer} /></td>
                <td className="px-5 py-4 text-center font-semibold text-ink bg-[rgba(79,70,229,0.04)]">
                  <Cell value={row.dxf} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
