'use client';

import { motion, useMotionValue, useSpring, useTransform, type MotionProps } from 'framer-motion';

interface TiltCardProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Max rotation in degrees (default 6) */
  maxTilt?: number;
}

/**
 * Drop-in replacement for `motion.div` that adds mouse-tracked 3D tilt on hover.
 * Accepts all standard Framer Motion props (variants, animate, transition, etc.)
 */
export function TiltCard({ children, className, maxTilt = 6, style, ...motionProps }: TiltCardProps) {
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const springX = useSpring(rawX, { stiffness: 280, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 28 });

  const rotateX = useTransform(springY, [0, 1], [ maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [0, 1], [-maxTilt,  maxTilt]);

  return (
    <motion.div
      {...motionProps}
      className={className}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', ...style }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        rawX.set((e.clientX - rect.left) / rect.width);
        rawY.set((e.clientY - rect.top)  / rect.height);
      }}
      onMouseLeave={() => {
        rawX.set(0.5);
        rawY.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}
