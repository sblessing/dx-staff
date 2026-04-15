'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

/* ── Animation variants ─────────────────────────────────────────────────── */
const FADE_UP = {
  hidden:  { opacity: 0, y: 24 },
  visible: (d: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

// Word-by-word stagger for headline
const WORD = {
  hidden:  { opacity: 0, y: 32, filter: 'blur(4px)' },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* ── Stats ───────────────────────────────────────────────────────────────── */
const STATS = [
  { value: '48h',  label: 'Average Scoping Turnaround' },
  { value: '94%',  label: 'On-Time Delivery Rate' },
  { value: '€0',   label: 'Cost Overruns (Fixed Scope)' },
];

// Headline words for stagger — line 1
const LINE1 = ['SAP', 'BTP', 'delivered'];
// Line 2: "with <gradient>precision.</gradient>"
const LINE2_PLAIN = ['with'];
const LINE2_ACCENT = 'precision.';

export function Hero() {
  const wordCount = LINE1.length;

  return (
    <section className="relative min-h-svh flex items-center overflow-hidden pt-16">

      {/* ── Background ──────────────────────────────────────────────────── */}
      <div className="absolute inset-0 -z-10 bg-brand-obsidian" aria-hidden>
        {/* Static base glow */}
        <div className="hero-glow absolute inset-0" />

        {/* Animated floating orbs */}
        <div
          className="absolute top-[8%] left-[2%] w-[560px] h-[560px] rounded-full bg-brand-indigo/[0.14] blur-[120px] will-change-transform"
          style={{ animation: 'float-a 20s ease-in-out infinite' }}
        />
        <div
          className="absolute top-[40%] right-[5%] w-[420px] h-[420px] rounded-full bg-brand-violet/[0.09] blur-[100px] will-change-transform"
          style={{ animation: 'float-b 26s ease-in-out infinite 4s' }}
        />
        <div
          className="absolute bottom-[10%] left-[28%] w-[300px] h-[300px] rounded-full bg-brand-sapphire/[0.07] blur-[80px] will-change-transform"
          style={{ animation: 'float-c 17s ease-in-out infinite 8s' }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #F5F5F7 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="container-content py-32 lg:py-40">
        <div className="max-w-[920px]">

          {/* Eyebrow chip */}
          <motion.div initial="hidden" animate="visible" variants={FADE_UP} custom={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(79,70,229,0.3)] bg-[rgba(79,70,229,0.10)] text-[#A5B4FC] text-body-sm font-medium mb-8">
              <ShieldCheck size={14} />
              AI-Powered SAP BTP Specialists
            </span>
          </motion.div>

          {/* Headline — word-by-word stagger */}
          <h1
            className="font-display font-extrabold text-display-xl leading-[1.05] tracking-[-0.03em] text-ink text-balance"
            aria-label="SAP BTP delivered with precision."
          >
            <span className="block">
              {LINE1.map((word, i) => (
                <motion.span
                  key={word}
                  className="inline-block mr-[0.22em] last:mr-0"
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={WORD}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block">
              {LINE2_PLAIN.map((word, i) => (
                <motion.span
                  key={word}
                  className="inline-block mr-[0.22em]"
                  custom={wordCount + i}
                  initial="hidden"
                  animate="visible"
                  variants={WORD}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                className="inline-block gradient-text"
                custom={wordCount + LINE2_PLAIN.length}
                initial="hidden"
                animate="visible"
                variants={WORD}
              >
                {LINE2_ACCENT}
              </motion.span>
            </span>
          </h1>

          {/* Sub-headline */}
          <motion.p
            className="mt-6 text-body-lg md:text-xl text-ink-muted max-w-[640px] text-pretty"
            initial="hidden" animate="visible" variants={FADE_UP} custom={0.55}
          >
            The fastest path from SAP BTP requirement to live solution.
            Named experts. Fixed scope. Zero compromise.
          </motion.p>

          {/* CTA group */}
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial="hidden" animate="visible" variants={FADE_UP} custom={0.65}
          >
            <Button href="/contact" size="lg">
              Book a scoping call
            </Button>
            <Button
              href="#how-it-works"
              variant="ghost"
              size="lg"
              className="gap-2"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[rgba(79,70,229,0.15)] border border-[rgba(79,70,229,0.3)]">
                <Play size={12} className="translate-x-px" />
              </span>
              See how it works
            </Button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="mt-16 flex flex-wrap gap-8 md:gap-0 md:divide-x md:divide-border"
            initial="hidden" animate="visible" variants={FADE_UP} custom={0.75}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="md:px-8 first:pl-0 last:pr-0">
                <p className="font-display font-extrabold text-display-md tracking-tight text-ink">
                  <AnimatedCounter value={value} duration={1.8} />
                </p>
                <p className="mt-1 text-label font-semibold uppercase tracking-[0.08em] text-accent">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Trust line */}
          <motion.p
            className="mt-10 text-caption text-ink-subtle"
            initial="hidden" animate="visible" variants={FADE_UP} custom={0.85}
          >
            Trusted by SAP teams across DACH, Benelux, Nordics &amp; UK
          </motion.p>
        </div>
      </div>
    </section>
  );
}
