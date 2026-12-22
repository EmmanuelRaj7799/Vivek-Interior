import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

export function ReviewsSection() {
  const { value, reviewCount, verified } = BUSINESS_CONFIG.reportedRating;
  const fullStars = Math.floor(value);
  const hasReviews = BUSINESS_CONFIG.verifiedReviews.length > 0;

  return (
    <section
      id="reviews"
      className="relative bg-[#F5F1E8] py-20 text-[#141414] sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Rating Summary Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.22em] text-[#624936]">
              Google Business Profile
            </p>
            <h2
              className="mt-2 font-serif font-medium leading-[1.08] text-[#141414]"
              style={{ fontSize: 'clamp(2.15rem, 4vw, 3.4rem)' }}
            >
              What Our Customers Say
            </h2>

            <div className="mt-8 border-t border-[#624936]/20 pt-7">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-6xl font-medium tabular-nums text-[#141414]">
                  {value.toFixed(1)}
                </span>
                <span className="text-sm text-[#624936]">out of 5</span>
              </div>

              <div className="mt-3 flex items-center gap-1" aria-label={`Reported rating ${value} out of 5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${
                      star <= fullStars
                        ? 'fill-[#C6A477] text-[#C6A477]'
                        : star === fullStars + 1
                        ? 'fill-[#C6A477]/35 text-[#C6A477]'
                        : 'text-[#624936]/30'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-[#3a322c]">
                Reported Google rating based on <span className="font-semibold tabular-nums">{reviewCount}</span> reviews.
              </p>
              {!verified && (
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#624936]/80">
                  Please verify live rating and review count directly on the Google Business Profile link below.
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_CONFIG.links.googleReviews}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#141414] px-5 py-3 text-xs font-semibold tracking-wider text-[#F5F1E8] transition-colors hover:bg-[#624936]"
                >
                  Read Google Reviews
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BUSINESS_CONFIG.links.leaveReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#624936]/40 px-5 py-3 text-xs font-semibold tracking-wider text-[#141414] transition-colors hover:border-[#C6A477] hover:bg-[#C6A477] hover:text-[#141414]"
                >
                  Leave a Google Review
                </a>
              </div>
            </div>
          </div>

          {/* Genuine Review Display Area */}
          <div className="lg:col-span-7">
            {hasReviews ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {BUSINESS_CONFIG.verifiedReviews.map((review) => (
                  <blockquote
                    key={review.id}
                    className="flex flex-col justify-between border border-[#624936]/18 bg-[#FFFFFF] p-6"
                  >
                    <div>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s <= review.rating
                                ? 'fill-[#C6A477] text-[#C6A477]'
                                : 'text-[#624936]/20'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#3a322c]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-5 border-t border-[#624936]/12 pt-3 text-xs">
                      <span className="font-semibold text-[#141414]">{review.author}</span>
                      <span className="mx-2 text-[#624936]/40">·</span>
                      <span className="text-[#624936]">{review.dateLabel}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="border border-[#624936]/20 bg-[#ECE5D8] p-8 sm:p-10">
                <p className="text-xs font-medium tracking-[0.2em] text-[#624936]">
                  Verified Customer Feedback
                </p>
                <h3 className="mt-3 font-serif text-3xl text-[#141414]">
                  Authentic reviews belong on Google.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3a322c]">
                  To maintain complete transparency, individual testimonial cards are kept hidden until genuine, verified customer reviews are published directly from the Google Business Profile or supplied by the business owner.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#624936]">
                  <span>View real customer experiences on Google Maps</span>
                  <a
                    href={BUSINESS_CONFIG.links.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#141414] underline underline-offset-4 hover:text-[#9D7D52]"
                  >
                    Open Google Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
