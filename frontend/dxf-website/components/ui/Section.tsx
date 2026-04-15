/**
 * Section container + header — Brand Guidelines v1.0
 * Section padding: 96px desktop / 64px mobile
 * Max content width: 1280px
 */
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'default' | 'subtle' | 'dark';
}

export function Section({ children, className, id, variant = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'section-padding',
        variant === 'default' && 'bg-surface',
        variant === 'subtle'  && 'bg-surface-subtle',
        variant === 'dark'    && 'bg-surface-overlay',
        className,
      )}
    >
      <div className="container-content">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
  /** Heading level — use h1 for page-level headings, h2 (default) for section headings */
  headingLevel?: 1 | 2;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  titleClassName,
  headingLevel = 2,
}: SectionHeaderProps) {
  const Heading = `h${headingLevel}` as 'h1' | 'h2';
  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center mx-auto max-w-[720px]',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-4 text-label font-semibold uppercase tracking-[0.12em] text-accent">
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          'font-display font-bold text-display-md md:text-display-lg text-ink text-balance',
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-5 text-body-lg text-ink-muted max-w-[600px] text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
