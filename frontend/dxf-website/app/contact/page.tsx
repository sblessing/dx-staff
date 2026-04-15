import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { ContactForm } from '@/components/sections/ContactForm';

export const metadata: Metadata = buildMetadata({
  title: 'Book a Scoping Call',
  description:
    'Request a free SAP BTP scoping call. Fixed-scope doc within 48 hours. No commitment until you sign — tell us your challenge and we\'ll scope it.',
  alternates: { canonical: '/contact' },
});

const NEXT_STEPS = [
  { n: '1', label: 'We review your brief',          detail: 'Within 24 hours' },
  { n: '2', label: 'Scoping questionnaire',          detail: 'If needed — max 15 mins' },
  { n: '3', label: 'Fixed-scope doc delivered',      detail: 'Within 48 hours' },
  { n: '4', label: 'You approve, we start',          detail: 'Zero lock-in until you sign' },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-brand-obsidian border-b border-border">
        <div className="container-content">
          <p className="text-label font-semibold uppercase tracking-[0.12em] text-accent mb-4">
            Contact
          </p>
          <h1 className="font-display font-bold text-display-lg md:text-display-xl text-ink text-balance max-w-3xl">
            Let&apos;s scope your project.
          </h1>
          <p className="mt-5 text-body-lg text-ink-muted max-w-[560px]">
            48-hour turnaround. Fixed-scope doc. No commitment until you sign.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-content">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            {/* Left — Form (client component) */}
            <ContactForm />

            {/* Right — What happens next + contact info */}
            <div className="lg:pt-2">
              <h2 className="font-display font-semibold text-heading-xl text-ink mb-8">
                What happens next
              </h2>
              <ol className="space-y-6">
                {NEXT_STEPS.map(({ n, label, detail }) => (
                  <li key={n} className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent/10 border border-accent/20 font-display font-bold text-body-sm text-accent shrink-0 mt-0.5">
                      {n}
                    </span>
                    <div>
                      <p className="text-body-md font-semibold text-ink">{label}</p>
                      <p className="text-body-sm text-ink-muted">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 pt-8 border-t border-border space-y-3">
                <p className="text-body-sm text-ink-muted">Prefer direct contact?</p>
                <a
                  href="mailto:hello@dxf.io"
                  className="block text-body-md font-medium text-accent hover:text-accent-hover transition-colors"
                >
                  hello@dxf.io
                </a>
                <a
                  href="https://linkedin.com/company/dxf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-body-sm text-ink-muted hover:text-ink transition-colors"
                >
                  linkedin.com/company/dxf
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
