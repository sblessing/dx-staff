'use client';

import { MotionConfig } from 'framer-motion';

/**
 * Wraps the app with Framer Motion's MotionConfig so that `reducedMotion="user"`
 * automatically disables/reduces animations when the OS prefers reduced motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
