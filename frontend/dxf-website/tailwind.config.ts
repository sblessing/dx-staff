import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── DXF Color Tokens (Brand Guidelines v1.0, DXF-19) ────────────────
      colors: {
        surface: {
          DEFAULT: 'var(--color-surface)',
          subtle:  'var(--color-surface-subtle)',
          raised:  'var(--color-surface-raised)',
          overlay: 'var(--color-surface-overlay)',
        },
        ink: {
          DEFAULT: 'var(--color-ink)',
          muted:   'var(--color-ink-muted)',
          subtle:  'var(--color-ink-subtle)',
          inverse: 'var(--color-ink-inverse)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hover:   'var(--color-accent-hover)',
          muted:   'var(--color-accent-muted)',
          soft:    'var(--color-accent-soft)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          strong:  'var(--color-border-strong)',
        },
        brand: {
          obsidian: '#0A0A0F',
          arctic:   '#F5F5F7',
          indigo:   '#4F46E5',
          violet:   '#7C3AED',
          sapphire: '#0EA5E9',
          graphite: '#18181F',
          mist:     '#EBEBEF',
          slate:    '#2D2D3A',
          stone:    '#D1D1DB',
        },
      },

      // ─── Typography ────────────────────────────────────────────────────
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-sans)',    'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      fontSize: {
        // Desktop scale from Brand Guidelines
        'display-xl': ['4.5rem',   { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '800' }],
        'display-lg': ['3.5rem',   { lineHeight: '1.1',  letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['2.75rem',  { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-xl': ['2.25rem',  { lineHeight: '1.2',  letterSpacing: '-0.01em', fontWeight: '600' }],
        'heading-lg': ['1.75rem',  { lineHeight: '1.3',  letterSpacing: '0',       fontWeight: '600' }],
        'heading-md': ['1.375rem', { lineHeight: '1.4',  letterSpacing: '0',       fontWeight: '600' }],
        'heading-sm': ['1.125rem', { lineHeight: '1.5',  letterSpacing: '0',       fontWeight: '600' }],
        'body-lg':    ['1.125rem', { lineHeight: '1.7',  letterSpacing: '0',       fontWeight: '400' }],
        'body-md':    ['1rem',     { lineHeight: '1.6',  letterSpacing: '0',       fontWeight: '400' }],
        'body-sm':    ['0.875rem', { lineHeight: '1.5',  letterSpacing: '0.01em',  fontWeight: '400' }],
        'caption':    ['0.75rem',  { lineHeight: '1.4',  letterSpacing: '0.02em',  fontWeight: '500' }],
        'label':      ['0.6875rem',{ lineHeight: '1.3',  letterSpacing: '0.08em',  fontWeight: '600' }],
      },

      // ─── Spacing ───────────────────────────────────────────────────────
      maxWidth: {
        'content': '80rem',  // 1280px
        'narrow':  '45rem',  // 720px
        'wide':    '90rem',  // 1440px
      },

      // ─── Border Radius ─────────────────────────────────────────────────
      borderRadius: {
        'sm':   '4px',
        'md':   '8px',
        'lg':   '12px',
        'xl':   '16px',
        '2xl':  '24px',
        'full': '9999px',
      },

      // ─── Shadows ───────────────────────────────────────────────────────
      boxShadow: {
        'sm':   'var(--shadow-sm)',
        'md':   'var(--shadow-md)',
        'lg':   'var(--shadow-lg)',
        'glow': 'var(--shadow-glow)',
        'glow-sm': '0 0 20px rgba(79,70,229,0.2)',
      },

      // ─── Animations ────────────────────────────────────────────────────
      animation: {
        'fade-in':  'fadeIn 0.5s ease forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer':  'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        'fast':   '150ms',
        'base':   '250ms',
        'smooth': '400ms',
        'slow':   '600ms',
      },
    },
  },
  plugins: [],
};

export default config;
