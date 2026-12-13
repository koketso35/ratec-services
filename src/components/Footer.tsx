import { COMPANY_INFO } from '../data/ratecData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-inverse-on-surface border-t-4 border-burnt-orange">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="font-display text-lg font-extrabold text-white">
            {COMPANY_INFO.legalName}
          </p>
          <p className="font-body text-sm text-inverse-on-surface/85">
            {COMPANY_INFO.address} · Open 24 Hours ·{' '}
            <a
              href={COMPANY_INFO.phoneHref}
              className="underline text-safety-amber hover:opacity-90 tabular-nums font-semibold"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </p>
          <p className="font-mono text-xs text-inverse-on-surface/75">
            Serving {COMPANY_INFO.serviceBelt}
          </p>
        </div>

        <p className="font-body text-sm text-inverse-on-surface/80">
          © {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
        </p>
      </div>

      {/* Signature Safety Amber Bottom Bar */}
      <div className="h-3 w-full bg-safety-amber" aria-hidden="true" />
    </footer>
  );
}
