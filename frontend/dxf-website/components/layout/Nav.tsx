'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { href: '/services',     label: 'Services' },
  { href: '/why-dxf',      label: 'Why DXF' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/blog',         label: 'Blog' },
  { href: '/pricing',      label: 'Pricing' },
];

const drawerVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0, opacity: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    x: '100%', opacity: 0,
    transition: { duration: 0.25, ease: [0.55, 0, 1, 0.45] },
  },
};

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

const linkVariants = {
  hidden:  { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.3, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Nav() {
  const pathname = usePathname();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [isDark,    setIsDark]    = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    const next = html.classList.contains('dark') ? 'light' : 'dark';
    html.classList.remove('dark', 'light');
    html.classList.add(next);
    setIsDark(next === 'dark');
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 h-16 transition-all duration-base',
          scrolled
            ? 'bg-surface/85 backdrop-blur-[12px] border-b border-border shadow-sm'
            : 'bg-transparent',
        )}
      >
        <div className="container-content h-full flex items-center justify-between gap-8">
          {/* Logo */}
          <Link
            href="/"
            className="font-display font-extrabold text-xl tracking-[-0.02em] text-ink hover:text-accent transition-colors duration-fast shrink-0"
            aria-label="DXF — Home"
          >
            DXF
          </Link>

          {/* Desktop center links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'relative px-3 py-2 text-[15px] font-medium transition-colors duration-fast',
                  isActive(href)
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink',
                  'after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5',
                  'after:bg-accent after:rounded-full after:transition-transform after:duration-fast after:origin-left',
                  isActive(href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right: theme toggle + CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors duration-fast"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Button href="/contact" size="md" className="hidden md:inline-flex">
              Book a Call
            </Button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-surface-subtle transition-colors duration-fast"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-40 bg-brand-obsidian/60 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-40 w-[min(320px,100vw)] bg-surface-subtle border-l border-border flex flex-col pt-16"
            >
              <nav className="flex-1 px-5 pt-8 flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map(({ href, label }, i) => (
                  <motion.div
                    key={href}
                    custom={i}
                    variants={linkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={href}
                      className={cn(
                        'flex items-center h-12 px-3 rounded-lg font-display font-semibold text-heading-md tracking-tight transition-colors duration-fast',
                        isActive(href)
                          ? 'text-accent bg-accent-soft'
                          : 'text-ink-muted hover:text-ink hover:bg-surface-overlay',
                      )}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="px-5 pb-8 flex flex-col gap-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <Button href="/contact" size="lg" className="w-full justify-center">
                  Book a Call
                </Button>
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center gap-2 h-11 px-4 rounded-md text-ink-muted border border-border text-body-sm font-medium hover:text-ink hover:border-border-strong transition-colors"
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  {isDark ? 'Light mode' : 'Dark mode'}
                </button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
