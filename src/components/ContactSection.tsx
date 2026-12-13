import { useState } from 'react';
import { Phone, MapPin, Clock, Navigation, MessageCircle, Copy, Check } from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/ratecData';
import { ResilientImage } from './ResilientImage';

export function ContactSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${COMPANY_INFO.address} (Plus Code ${COMPANY_INFO.plusCode})`,
      );
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2000);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-surface-low border-t border-surface-border py-12 md:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
              Workshop &amp; 24/7 Dispatch
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight">
              Contact Us
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span
                className="w-11 h-11 rounded-sm bg-safety-amber text-on-safety-amber flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <p className="font-body text-xs font-bold text-burnt-orange-dark tracking-wide">
                  24/7 Phone
                </p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-xl md:text-2xl font-bold text-charcoal-900 underline underline-offset-4 hover:text-burnt-orange transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className="w-11 h-11 rounded-sm bg-safety-amber text-on-safety-amber flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <MapPin className="w-5 h-5" />
              </span>
              <div>
                <p className="font-body text-xs font-bold text-burnt-orange-dark tracking-wide">
                  Address · Plus Code {COMPANY_INFO.plusCode}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-body text-base font-medium text-charcoal-900">
                    {COMPANY_INFO.address}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 text-xs font-bold text-burnt-orange-dark hover:underline cursor-pointer"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span
                className="w-11 h-11 rounded-sm bg-safety-amber text-on-safety-amber flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <p className="font-body text-xs font-bold text-burnt-orange-dark tracking-wide">
                  Hours
                </p>
                <p className="font-body text-base font-medium text-charcoal-900">
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <a
              href={COMPANY_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-white text-charcoal-900 border-2 border-charcoal-900 font-body text-base font-bold hover:bg-charcoal-900 hover:text-white transition-colors duration-150 whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full bg-whatsapp text-on-whatsapp font-body text-base font-bold hover:brightness-95 transition-all duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

        {/* Hexagonal Yard Depot Photo Frame (Propagating Template Hexagon Motif) */}
        <div className="lg:col-span-5 flex flex-col items-center gap-3">
          <div className="w-[290px] h-[256px] sm:w-[320px] sm:h-[282px] p-2.5 clip-hex bg-gradient-to-br from-safety-amber via-gold-rich to-gold-deep shadow-lg">
            <div className="w-full h-full clip-hex bg-white overflow-hidden">
              <ResilientImage
                src={MEDIA_ASSETS.yardDepotPhoto}
                alt="RTEC Services Burgersfort yard entrance and service vehicles at 30 Nong Street"
                className="w-full h-full object-cover object-center"
                fallbackLabel="30 Nong St, Burgersfort"
              />
            </div>
          </div>
          <span className="font-mono text-xs font-semibold text-charcoal-700">
            30 Nong St · Elephant Hills, Burgersfort
          </span>
        </div>
      </div>
    </section>
  );
}
