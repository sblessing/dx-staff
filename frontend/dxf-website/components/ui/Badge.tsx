/**
 * DXF Badge / Status label — Brand Guidelines v1.0
 */
import { cn } from '@/lib/utils';

type BadgeVariant = 'brand' | 'success' | 'warning' | 'error' | 'muted' | 'tech';

const variantClasses: Record<BadgeVariant, string> = {
  brand:
    'bg-[rgba(79,70,229,0.12)] text-[#818CF8] border border-[rgba(79,70,229,0.24)]',
  success:
    'bg-[rgba(34,197,94,0.12)] text-[#22C55E] border border-[rgba(34,197,94,0.24)]',
  warning:
    'bg-[rgba(245,158,11,0.12)] text-[#F59E0B] border border-[rgba(245,158,11,0.24)]',
  error:
    'bg-[rgba(239,68,68,0.12)] text-[#EF4444] border border-[rgba(239,68,68,0.24)]',
  muted:
    'bg-[rgba(107,114,128,0.12)] text-ink-subtle border border-[rgba(107,114,128,0.24)]',
  tech:
    'bg-surface-subtle text-ink-muted border border-border',
};

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = 'muted', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center h-6 px-2.5 rounded-full',
        'text-label font-semibold uppercase tracking-[0.08em]',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TechPill({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center h-7 px-3 rounded-sm',
        'text-body-sm text-ink-muted bg-surface-subtle border border-border',
        className,
      )}
    >
      {children}
    </span>
  );
}
