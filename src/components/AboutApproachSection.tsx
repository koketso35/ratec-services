import { ShieldCheck, Users, Award, Compass } from 'lucide-react';
import {
  ABOUT_INTRO,
  APPROACH_PILLARS,
  EXPERTISE_DISCIPLINES,
} from '../data/ratecData';

function getPillarIcon(id: string) {
  switch (id) {
    case 'quality-assurance':
      return <Award className="w-5 h-5 text-on-safety-amber" aria-hidden="true" />;
    case 'client-centric':
      return <Users className="w-5 h-5 text-on-safety-amber" aria-hidden="true" />;
    case 'reliability':
      return <ShieldCheck className="w-5 h-5 text-on-safety-amber" aria-hidden="true" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-on-safety-amber" aria-hidden="true" />;
  }
}

export function AboutApproachSection() {
  return (
    <>
      {/* Expertise & Company Intro on Crisp White */}
      <section id="about" className="bg-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>About RTEC Services</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight text-balance">
              Engineering Expertise Built for Mining &amp; Heavy Plant
            </h2>

            <p className="font-body text-base md:text-lg text-charcoal-800 leading-relaxed max-w-prose">
              {ABOUT_INTRO}
            </p>
          </div>

          {/* 6 Core Disciplines Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {EXPERTISE_DISCIPLINES.map((discipline) => (
              <div
                key={discipline}
                className="bg-surface-low border border-surface-border border-t-4 border-t-gold-rich rounded-sm px-4 py-3.5 flex items-center"
              >
                <span className="font-body text-sm font-bold text-charcoal-900">
                  {discipline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach on Light Industrial Surface */}
      <section
        id="approach"
        className="bg-surface-low border-t border-surface-border py-12 md:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
              How We Work
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight text-balance">
              Our Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {APPROACH_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="bg-white border border-surface-border border-t-4 border-t-safety-amber rounded-md p-6 flex flex-col gap-3 h-full"
              >
                <span className="w-10 h-10 rounded-sm bg-safety-amber flex items-center justify-center shrink-0">
                  {getPillarIcon(pillar.id)}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-charcoal-900 tracking-wide">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm md:text-base text-charcoal-800 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
