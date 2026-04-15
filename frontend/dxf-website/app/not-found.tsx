import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — Page Not Found | DXF',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
          404
        </p>
        <h1 className="text-display-md text-ink mb-4">Page not found</h1>
        <p className="text-ink-muted mb-8 max-w-sm mx-auto">
          This page doesn't exist. Head back to the homepage or explore our services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-accent text-ink-inverse text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            Go home
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl border border-border text-sm font-medium text-ink-muted hover:text-ink hover:bg-surface-raised transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
