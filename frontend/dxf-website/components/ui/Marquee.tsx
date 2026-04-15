'use client';

import { cn } from '@/lib/utils';

interface MarqueeProps {
  items: string[];
  className?: string;
  /** Seconds for one full loop (default 36) */
  speed?: number;
}

/**
 * Infinite horizontal scroll marquee. Duplicates items so the loop is seamless.
 * Pauses on hover.
 */
export function Marquee({ items, className, speed = 36 }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      aria-hidden
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-surface to-transparent" />

      <div
        className="marquee-track flex gap-3 w-max"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center px-4 py-2 rounded-full border border-border text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle bg-surface-subtle whitespace-nowrap shrink-0"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
