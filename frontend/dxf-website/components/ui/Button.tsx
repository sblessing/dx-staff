/**
 * DXF Button component — Brand Guidelines v1.0
 * Variants: primary (gradient), secondary (outlined), ghost
 * Sizes: sm (36px), md (44px), lg (52px)
 */
import { forwardRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize    = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps =
  | (ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never })
  | (ButtonBaseProps & { href: string; target?: string; rel?: string; onClick?: never });

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-brand text-white font-semibold shadow-glow-sm ' +
    'hover:brightness-110 hover:shadow-glow active:scale-[0.98] ' +
    'transition-all duration-fast',
  secondary:
    'bg-transparent border border-border text-ink font-semibold ' +
    'hover:border-accent hover:text-accent ' +
    'transition-all duration-fast',
  ghost:
    'bg-transparent text-accent font-semibold ' +
    'hover:bg-accent-soft ' +
    'transition-all duration-fast',
  outline:
    'bg-transparent border-2 border-accent text-accent font-semibold ' +
    'hover:bg-accent-soft ' +
    'transition-all duration-fast',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm:  'h-9  px-4  text-[13px] rounded-md  gap-1.5',
  md:  'h-11 px-6  text-[15px] rounded-md  gap-2',
  lg:  'h-13 px-8  text-base   rounded-lg  gap-2.5',
};

const baseClasses =
  'inline-flex items-center justify-center ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ' +
  'disabled:opacity-40 disabled:cursor-not-allowed select-none';

export const Button = forwardRef<HTMLElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

    if ('href' in props && props.href) {
      const { href, target, rel, ...rest } = props as ButtonBaseProps & { href: string; target?: string; rel?: string };
      return (
        <Link
          href={href}
          target={target}
          rel={rel}
          className={classes}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(rest as object)}
        >
          {children}
        </Link>
      );
    }

    return (
      <button
        className={classes}
        ref={ref as React.Ref<HTMLButtonElement>}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
