'use client';

import { useState, type FormEvent } from 'react';
import { ChevronDown, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const BTP_AREAS = [
  'Integration (CPI / iFlow)',
  'Extension (CAP / Fiori)',
  'AI Extension',
  'BTP Architecture',
  'SuccessFactors',
  'Other',
];

const TIMELINES = [
  'ASAP (within 2 weeks)',
  '1 month',
  '2–3 months',
  '3–6 months',
  'Planning / exploring',
];

function InputField({
  label, id, required, ...props
}: { label: string; id: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="block text-body-sm font-medium text-ink-muted mb-2">
        {label}{required && <span className="text-accent ml-0.5" aria-hidden>*</span>}
      </label>
      <input
        id={id}
        required={required}
        className={cn(
          'w-full h-11 px-4 rounded-lg text-body-md text-ink placeholder:text-ink-subtle',
          'bg-surface-subtle border border-border',
          'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
          'transition-colors duration-fast',
        )}
        {...props}
      />
    </div>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to CRM / Calendly / email endpoint before launch
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle size={48} className="text-[#22C55E] mb-5" aria-hidden />
        <h2 className="font-display font-bold text-heading-xl text-ink mb-3">
          Brief received
        </h2>
        <p className="text-body-md text-ink-muted max-w-sm">
          We&apos;ll review it and be back within 24 hours. If we need more info, we&apos;ll send a short questionnaire.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <InputField label="First name" id="first_name" required placeholder="Jana" autoComplete="given-name" />
        <InputField label="Last name"  id="last_name"  required placeholder="Müller" autoComplete="family-name" />
      </div>
      <InputField label="Company" id="company" required placeholder="Acme GmbH" autoComplete="organization" />
      <InputField label="Work email" id="email" type="email" required placeholder="jana@acme.com" autoComplete="email" />
      <InputField label="Role / Title" id="role" placeholder="Head of Architecture" autoComplete="organization-title" />

      {/* BTP area dropdown */}
      <div>
        <label htmlFor="btp_area" className="block text-body-sm font-medium text-ink-muted mb-2">
          BTP area<span className="text-accent ml-0.5" aria-hidden>*</span>
        </label>
        <div className="relative">
          <select
            id="btp_area"
            required
            defaultValue=""
            className={cn(
              'w-full h-11 pl-4 pr-10 rounded-lg text-body-md text-ink appearance-none',
              'bg-surface-subtle border border-border',
              'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
              'transition-colors duration-fast',
            )}
          >
            <option value="" disabled className="text-ink-subtle">Select area…</option>
            {BTP_AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            aria-hidden
          />
        </div>
      </div>

      {/* Project description */}
      <div>
        <label htmlFor="description" className="block text-body-sm font-medium text-ink-muted mb-2">
          Project description<span className="text-accent ml-0.5" aria-hidden>*</span>
        </label>
        <textarea
          id="description"
          required
          rows={5}
          placeholder="Describe your SAP BTP challenge or what you'd like to build…"
          className={cn(
            'w-full px-4 py-3 rounded-lg text-body-md text-ink placeholder:text-ink-subtle resize-y min-h-[120px]',
            'bg-surface-subtle border border-border',
            'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
            'transition-colors duration-fast',
          )}
        />
      </div>

      {/* Preferred timeline */}
      <div>
        <label htmlFor="timeline" className="block text-body-sm font-medium text-ink-muted mb-2">
          Preferred timeline
        </label>
        <div className="relative">
          <select
            id="timeline"
            defaultValue=""
            className={cn(
              'w-full h-11 pl-4 pr-10 rounded-lg text-body-md text-ink appearance-none',
              'bg-surface-subtle border border-border',
              'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30',
              'transition-colors duration-fast',
            )}
          >
            <option value="" className="text-ink-subtle">Select timeline…</option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            aria-hidden
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="w-full justify-center">
        Request a scoping call
      </Button>

      <p className="text-caption text-ink-subtle text-center">
        No commitment. We&apos;ll scope first, you decide later.
      </p>
    </form>
  );
}
