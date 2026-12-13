import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/ratecData';

const NAV_LINKS = [
  { href: '#about', label: 'Approach' },
  { href: '#services', label: 'Services' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white text-charcoal-900 border-b-2 border-charcoal-900">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange rounded-sm"
        >
          <span className="font-display text-2xl font-bold tracking-tight text-charcoal-900 leading-none uppercase">
            {COMPANY_INFO.brandShort}
          </span>
          <span className="w-4 h-1.5 bg-safety-amber rounded-sm shrink-0" aria-hidden="true" />
          <span className="font-display text-lg font-bold tracking-wide text-charcoal-900 leading-none uppercase">
            Services
          </span>
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-bold text-charcoal-900 hover:text-burnt-orange hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 md:px-6 py-2 rounded-full bg-safety-amber text-on-safety-amber font-body text-sm md:text-base font-bold hover:brightness-95 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal-900"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border-2 border-charcoal-900 text-charcoal-900 hover:bg-surface-low transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-surface-border bg-white px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center px-3 rounded-md font-body text-base font-bold text-charcoal-900 hover:bg-surface-low hover:text-burnt-orange transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
