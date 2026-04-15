import Link from 'next/link';
import { Linkedin, Twitter, Github } from 'lucide-react';
import { siteConfig } from '@/lib/metadata';

const FOOTER_LINKS = {
  Services: [
    { href: '/services#btp-architecture',  label: 'BTP Architecture' },
    { href: '/services#integration-suite', label: 'Integration Suite' },
    { href: '/services#extensions',        label: 'Extensions & CAP' },
    { href: '/services#ai-layers',         label: 'AI Extensions' },
  ],
  Company: [
    { href: '/why-dxf',      label: 'Why DXF' },
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/blog',         label: 'Blog' },
    { href: '/pricing',      label: 'Pricing' },
  ],
  Legal: [
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/imprint', label: 'Imprint' },
  ],
};

const SOCIAL_LINKS = [
  { href: 'https://linkedin.com/company/dxf', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://twitter.com/dxfio',         label: 'Twitter',  Icon: Twitter },
  { href: 'https://github.com/dxfio',          label: 'GitHub',   Icon: Github },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-obsidian border-t border-border">
      <div className="container-content py-16">
        {/* Top grid */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:gap-16">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-block font-display font-extrabold text-xl tracking-[-0.02em] text-ink"
            >
              DXF
            </Link>
            <p className="mt-3 text-body-sm text-ink-muted leading-relaxed max-w-[220px]">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-caption text-ink-subtle">
              AI-powered SAP BTP talent.
            </p>
            {/* Social links */}
            <div className="mt-4 flex items-center gap-2">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-8 h-8 rounded-md text-ink-subtle hover:text-ink hover:bg-surface-subtle border border-border hover:border-border-strong transition-colors duration-fast"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-label font-semibold uppercase tracking-[0.08em] text-ink-subtle mb-4">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-body-sm text-ink-muted hover:text-ink transition-colors duration-fast"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-ink-subtle">
            &copy; {year} DXF. All rights reserved.
          </p>
          <p className="text-caption text-ink-subtle">
            DACH &middot; Benelux &middot; Nordics &middot; UK
          </p>
        </div>
      </div>
    </footer>
  );
}
