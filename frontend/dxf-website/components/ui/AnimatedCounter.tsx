'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface AnimatedCounterProps {
  /** Value string, e.g. "94%", "48h", "€12M+", "0" */
  value: string;
  className?: string;
  duration?: number;
}

/** Extract the first numeric run from a string, plus prefix/suffix. */
function parse(raw: string) {
  const m = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!m) return null;
  return { prefix: m[1], num: parseFloat(m[2]), suffix: m[3] };
}

/** Ease-out-quart */
function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

export function AnimatedCounter({ value, className, duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [displayed, setDisplayed] = useState(() => {
    const p = parse(value);
    return p ? `${p.prefix}0${p.suffix}` : value;
  });

  useEffect(() => {
    if (!inView) return;
    const p = parse(value);
    if (!p) { setDisplayed(value); return; }

    const { prefix, num, suffix } = p;
    const isDecimal = String(num).includes('.');
    const decimals = isDecimal ? (String(num).split('.')[1]?.length ?? 0) : 0;
    const totalMs = duration * 1000;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalMs, 1);
      const eased = easeOutQuart(progress);
      const current = num * eased;
      const formatted = decimals > 0
        ? current.toFixed(decimals)
        : Math.floor(current).toString();
      setDisplayed(`${prefix}${formatted}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplayed(value);
    };

    requestAnimationFrame(tick);
  }, [inView, value, duration]);

  return <span ref={ref} className={className}>{displayed}</span>;
}
