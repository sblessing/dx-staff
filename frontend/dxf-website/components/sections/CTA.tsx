'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/Button';

export function CTASection() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-brand" aria-hidden />
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 -z-10 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="container-content">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[700px] mx-auto"
        >
          <h2 className="font-display font-bold text-display-md md:text-display-lg text-white text-balance">
            Ready to move at BTP speed?
          </h2>
          <p className="mt-5 text-body-lg text-white/75 text-pretty">
            Let&apos;s scope your first project. No commitment. 48-hour turnaround.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/contact"
              size="lg"
              className="bg-white text-brand-indigo hover:bg-white/90 hover:shadow-lg shadow-glow"
            >
              Book your free scoping call
            </Button>
            <Button
              href="/case-studies"
              variant="ghost"
              size="lg"
              className="text-white/80 hover:text-white hover:bg-white/10"
            >
              See our work
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
