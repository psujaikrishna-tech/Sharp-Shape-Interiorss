import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS, GOOGLE_REVIEWS } from '../data/business';

function StarRow({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-y border-[#E8E4DC] bg-[#F9F8F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2
              className="font-serif font-medium tracking-[-0.015em] text-[#1C1C1C]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
            >
              Client Reviews
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#5C5852]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1C1C] tabular-nums">
                <Star
                  className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
                  aria-hidden="true"
                />
                {BUSINESS.rating}
              </span>
              <span className="tabular-nums">
                ({BUSINESS.reviewCount} Google Reviews)
              </span>
              <span aria-hidden="true" className="text-[#C5A059]">
                ·
              </span>
              <span>Verified homeowner feedback</span>
            </div>
          </div>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start rounded-sm border border-[#1C1C1C]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors duration-150 hover:border-[#C5A059] hover:text-[#8C6A2A] whitespace-nowrap shrink-0 md:self-auto"
          >
            <span>Read All Reviews on Google</span>
            <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex h-full flex-col justify-between rounded-sm border border-[#E8E4DC] bg-white p-7 sm:p-8"
            >
              <div>
                <StarRow count={review.rating} />
                <blockquote className="mt-5 text-sm leading-[1.7] text-[#1C1C1C]/90 sm:text-[0.9375rem]">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-7 border-t border-[#E8E4DC] pt-4">
                <p className="font-serif text-base font-medium text-[#1C1C1C]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5852]">
                  {review.rating} ★{review.badge ? ` · ${review.badge}` : ''} · Google
                  Review
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
