import {
  Wrench,
  Hammer,
  Cog,
  Target,
  Phone,
  ArrowRight,
  Check,
  ChevronsRight,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  SERVICES_OVERVIEW,
  ServiceCategory,
} from '../data/ratecData';

interface ServicesSectionProps {
  selectedService: ServiceCategory;
  onSelectService: (service: ServiceCategory, detailHint?: string, markUrgent?: boolean) => void;
}

function getCoreServiceIcon(id: string) {
  switch (id) {
    case 'machine-repairs':
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
    case 'attachment-manufacture':
      return <Hammer className="w-5 h-5" aria-hidden="true" />;
    case 'engine-hydraulic-servicing':
      return <Cog className="w-5 h-5" aria-hidden="true" />;
    case 'precision-line-boring':
      return <Target className="w-5 h-5" aria-hidden="true" />;
    default:
      return <Wrench className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ServicesSection({ selectedService, onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-white border-t border-surface-border py-12 md:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        {/* Section Heading + Overview */}
        <div className="flex flex-col gap-3 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
            <span>Capabilities &amp; OEM Parts</span>
            <ChevronsRight className="w-4 h-4" aria-hidden="true" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight text-balance">
            Our Services
          </h2>
          <p className="font-body text-base text-charcoal-800 leading-relaxed">
            {SERVICES_OVERVIEW}
          </p>
        </div>

        {/* 24/7 Urgent Breakdown & OEM Parts Highlight Strip */}
        <article className="bg-charcoal-900 text-white border-2 border-charcoal-900 rounded-md p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span
              className="w-10 h-10 rounded-sm bg-safety-amber text-on-safety-amber flex items-center justify-center shrink-0 mt-0.5"
              aria-hidden="true"
            >
              <Phone className="w-5 h-5" />
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                24/7 Breakdown Call-Outs &amp; OEM Spec Parts Supply
              </h3>
              <p className="font-body text-sm md:text-base text-inverse-on-surface/90 max-w-2xl">
                Rapid on-site diagnostics, urgent repairs, and OEM-specification replacement parts across Burgersfort, Steelpoort, and the surrounding mining belt.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectService('24/7 Breakdown Call-Outs & Parts', undefined, true)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-charcoal-800 text-white border border-safety-amber font-body text-sm font-bold hover:bg-charcoal-700 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-amber"
            >
              <span>Log Urgent Breakdown</span>
              <ArrowRight className="w-4 h-4 text-safety-amber shrink-0" aria-hidden="true" />
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-safety-amber text-on-safety-amber font-body text-sm font-bold hover:brightness-95 transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </article>

        {/* 4 Core Specialized Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {CORE_SERVICES.map((service) => {
            const isSelected = selectedService === service.category;
            const isAttachments = service.id === 'attachment-manufacture';

            return (
              <article
                key={service.id}
                className={`bg-surface-low rounded-md p-6 flex flex-col justify-between gap-5 h-full border transition-colors duration-150 ${
                  isSelected
                    ? 'border-2 border-burnt-orange bg-white'
                    : 'border-surface-border'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className="w-10 h-10 rounded-sm bg-safety-amber text-on-safety-amber flex items-center justify-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        {getCoreServiceIcon(service.id)}
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-xs font-semibold text-burnt-orange-dark">
                          {service.badgeText}
                        </span>
                        <h3 className="font-display text-xl font-bold uppercase text-charcoal-900 tracking-wide">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="font-body text-sm md:text-base text-charcoal-800 leading-relaxed">
                    {service.summary}
                  </p>

                  {service.bullets && !isAttachments && (
                    <ul className="flex flex-col gap-2 pt-1">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 font-body text-sm font-medium text-charcoal-900"
                        >
                          <Check
                            className="w-4 h-4 text-burnt-orange shrink-0 mt-0.5"
                            strokeWidth={2.75}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Interactive Attachment Catalog Buttons */}
                  {service.bullets && isAttachments && (
                    <div className="flex flex-col gap-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.bullets.map((attachment) => (
                          <button
                            key={attachment}
                            type="button"
                            onClick={() =>
                              onSelectService(
                                service.category,
                                `Attachment enquiry: ${attachment}`,
                                false,
                              )
                            }
                            className="text-left px-3 py-2 min-h-[40px] rounded-sm bg-white border border-surface-border hover:border-burnt-orange hover:text-burnt-orange-dark font-body text-sm font-semibold text-charcoal-900 transition-colors duration-150 flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="truncate">{attachment}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-burnt-orange shrink-0" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                      <p className="font-mono text-xs text-muted-surface-text">
                        Select an attachment above to pre-fill your quote request, or describe a custom build below.
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-surface-border">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.category, undefined, false)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] font-body text-sm font-bold text-burnt-orange-dark hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-orange rounded-sm"
                  >
                    <span>Enquire about {service.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
