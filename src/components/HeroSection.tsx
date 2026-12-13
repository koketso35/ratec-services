import { Phone, FileText, Check, ChevronsRight } from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/ratecData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuoteClick: () => void;
}

const HERO_BULLETS = [
  'MEWPs & Earth Moving Machinery Repairs',
  'Custom Attachment Design & Manufacture',
  'OEM Spec Parts & Precision Line Boring',
] as const;

export function HeroSection({ onRequestQuoteClick }: HeroSectionProps) {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Top Full-Width Machinery Banner */}
      <div className="relative h-[200px] sm:h-[240px] md:h-[290px] bg-charcoal-900 overflow-hidden">
        <ResilientImage
          src={MEDIA_ASSETS.workshopBannerPrimary}
          fallbackSrc={MEDIA_ASSETS.workshopBannerFallback}
          alt="RTEC Services heavy mining equipment workshop and machinery yard"
          className="w-full h-full object-cover object-center"
          fallbackLabel="RTEC Services Heavy Equipment Workshop"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-charcoal-900/25 via-transparent to-charcoal-900/55 pointer-events-none"
          aria-hidden="true"
        />

        {/* Diagonal Top-Cut Wedge into Gold/Amber Band */}
        <svg
          className="absolute bottom-0 left-0 w-full h-14 md:h-20 pointer-events-none"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 1200,72 1200,100 0,100" fill="#8C5900" />
        </svg>
      </div>

      {/* Signature Diagonal Gold + Charcoal Template Frame over Crisp White */}
      <div className="relative bg-charcoal-900 text-white">
        {/* Diagonal Rich Gold/Ochre Structural Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 1200 560"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="rtecGoldGradient" x1="0%" y1="0%" x2="100%" y2="30%">
                <stop offset="0%" stopColor="#A66B00" />
                <stop offset="55%" stopColor="#855300" />
                <stop offset="100%" stopColor="#5C3800" />
              </linearGradient>
            </defs>
            {/* Upper Gold Diagonal Polygon */}
            <polygon points="0,0 1200,0 1200,320 0,435" fill="url(#rtecGoldGradient)" />
            {/* Thin Accent Gold Stripe on Right */}
            <polygon points="820,440 1200,400 1200,430 820,468" fill="#855300" opacity="0.7" />
            {/* Clean White Cut into Page Body at Bottom */}
            <polygon points="0,536 1200,502 1200,560 0,560" fill="#FFFFFF" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 pt-6 pb-16 md:pt-8 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Giant Condensed Display Headline + Value Prop + Services Summary */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs md:text-sm font-semibold text-safety-amber tracking-wide">
                <span>Fabrication</span>
                <span className="mx-1.5 text-white/70" aria-hidden="true">·</span>
                <span>Mechanical Engineering</span>
                <span className="mx-1.5 text-white/70" aria-hidden="true">·</span>
                <span>24/7 Support</span>
              </p>

              <h1 className="font-display text-[clamp(2.75rem,5.2vw,4.25rem)] font-bold uppercase leading-[0.96] tracking-tight text-white text-balance">
                Heavy Equipment
                <br />
                <span className="text-safety-amber">&amp; MEWP</span> Specialists
              </h1>
            </div>

            <p className="font-body text-base md:text-lg text-white/95 max-w-lg leading-relaxed">
              Comprehensive repairs, custom attachment manufacture, OEM spec parts, and precision line boring built for mining and plant reliability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 py-3 rounded-full bg-safety-amber text-on-safety-amber font-body text-base font-bold hover:brightness-95 active:scale-[0.99] transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onRequestQuoteClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-5 py-3 rounded-full bg-charcoal-900 text-white border-2 border-safety-amber font-body text-base font-bold hover:bg-charcoal-800 active:scale-[0.99] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety-amber"
              >
                <FileText className="w-4 h-4 text-safety-amber shrink-0" aria-hidden="true" />
                <span>Request a Quote</span>
              </button>
            </div>

            {/* Template Lower Charcoal Strip: OUR SERVICES >> + Checkmarks */}
            <div className="pt-4 mt-2 flex flex-col gap-3">
              <div className="inline-flex items-center gap-1.5 font-display text-xl font-bold uppercase tracking-wide text-white">
                <span>Our Services</span>
                <ChevronsRight className="w-5 h-5 text-safety-amber" aria-hidden="true" />
              </div>

              <ul className="flex flex-col gap-2">
                {HERO_BULLETS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm md:text-base text-white/95">
                    <Check className="w-4 h-4 text-safety-amber shrink-0" strokeWidth={3} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Interlocking Beveled-Gold Hexagonal Photo Frames */}
          <div className="lg:col-span-6 flex items-center justify-center py-2">
            <div className="relative w-full max-w-[460px] flex flex-col items-center lg:items-end">
              {/* Primary Large Hexagon */}
              <div className="w-[270px] h-[238px] sm:w-[330px] sm:h-[290px] p-2.5 clip-hex bg-gradient-to-br from-safety-amber via-gold-rich to-gold-deep shadow-2xl z-10">
                <div className="w-full h-full clip-hex bg-charcoal-800 overflow-hidden">
                  <ResilientImage
                    src={MEDIA_ASSETS.heavyPlantPhoto}
                    alt="Heavy earthmoving mining excavator and wheel loader at work"
                    className="w-full h-full object-cover object-center"
                    fallbackLabel="Heavy Mining Plant"
                  />
                </div>
              </div>

              {/* Lower Two Interlocking Hexagons */}
              <div className="flex items-start justify-center lg:justify-end gap-3 -mt-10 sm:-mt-12 w-full pr-0 sm:pr-4 z-20">
                {/* Small Left Hexagon */}
                <div className="w-[144px] h-[126px] sm:w-[172px] sm:h-[150px] p-2 clip-hex bg-gradient-to-br from-safety-amber via-gold-rich to-gold-deep shadow-xl -mt-3">
                  <div className="w-full h-full clip-hex bg-charcoal-800 overflow-hidden">
                    <ResilientImage
                      src={MEDIA_ASSETS.technicianPhoto}
                      alt="RTEC technician inspecting hydraulic hoses on heavy machinery"
                      className="w-full h-full object-cover object-center"
                      fallbackLabel="Hydraulic & MEWP Support"
                    />
                  </div>
                </div>

                {/* Medium Right Hexagon */}
                <div className="w-[176px] h-[154px] sm:w-[210px] sm:h-[184px] p-2 clip-hex bg-gradient-to-br from-safety-amber via-gold-rich to-gold-deep shadow-xl mt-3">
                  <div className="w-full h-full clip-hex bg-charcoal-800 overflow-hidden">
                    <ResilientImage
                      src={MEDIA_ASSETS.yardDepotPhoto}
                      alt="RTEC Services depot yard and field service vehicles"
                      className="w-full h-full object-cover object-center"
                      fallbackLabel="Workshop & Field Service"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
