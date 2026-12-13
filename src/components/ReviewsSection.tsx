import { Star } from 'lucide-react';
import { REVIEWS } from '../data/ratecData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-surface-low border-t border-surface-border py-12 md:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-semibold text-burnt-orange-dark tracking-wide">
              Client Reviews
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase text-charcoal-900 tracking-tight text-balance">
              5.0 Rated on Google
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-md bg-safety-amber text-on-safety-amber border border-charcoal-900/15 self-start"
            aria-label="5.0 out of 5 stars on Google"
          >
            <span className="font-display text-lg font-extrabold tabular-nums leading-none">
              5.0
            </span>
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-on-safety-amber text-on-safety-amber"
                />
              ))}
            </div>
            <span className="font-body text-xs font-bold">Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-surface-border rounded-md p-6 flex flex-col justify-between gap-5 h-full"
            >
              <p className="font-body text-base md:text-lg text-charcoal-900 leading-relaxed font-medium">
                “{review.quote}”
              </p>
              <footer className="pt-3 border-t border-surface-border flex flex-col gap-1">
                <span className="font-body text-sm font-bold text-burnt-orange-dark tabular-nums">
                  {review.author} · {review.rating.toFixed(1)} ★
                </span>
                <span className="font-body text-sm text-charcoal-700">
                  Owner reply: {review.ownerReply}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
