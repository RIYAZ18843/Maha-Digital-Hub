import { useState } from 'react';
import { Plus, Star, CheckCircle2 } from 'lucide-react';
import {
  HOMEPAGE_MEDIA,
  CLIENT_ROW_ONE,
  CLIENT_ROW_TWO,
  INITIAL_REVIEWS,
} from '../../data';

export default function ClientsTestimonialsSection({ onNavigate }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: '',
    service: 'Website & SEO',
    quote: '',
    rating: 5,
  });

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.quote.trim()) return;
    const newReview = {
      name: reviewForm.name.trim(),
      role: reviewForm.role.trim() || 'Verified Business Client',
      service: reviewForm.service,
      quote: reviewForm.quote.trim(),
      rating: reviewForm.rating,
    };
    setReviews((prev) => [newReview, ...prev]);
    setReviewForm({
      name: '',
      role: '',
      service: 'Website & SEO',
      quote: '',
      rating: 5,
    });
    setReviewModalOpen(false);
  };

  return (
    <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
        <h2
          className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          50+ brands trust{' '}
          <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
            Maha Digital Hub
          </span>
        </h2>
      </div>

      <div className="marquee-wrap relative mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F8FAFF] via-[#F8FAFF]/85 to-transparent sm:w-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F8FAFF] via-[#F8FAFF]/85 to-transparent sm:w-40"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-[0_10px_32px_rgba(79,70,229,0.35)] ring-4 ring-white">
            <img
              src={HOMEPAGE_MEDIA.mahaLogo}
              alt=""
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-4 py-2">
          <div className="flex overflow-hidden">
            <div className="marquee-left flex w-max gap-4">
              {[...CLIENT_ROW_ONE, ...CLIENT_ROW_ONE].map((item, idx) => (
                <div
                  key={`r1-${idx}-${item.name}`}
                  className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${item.color}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[13.5px] font-semibold leading-tight text-[#0A1322] whitespace-nowrap">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-slate-500 whitespace-nowrap">
                      {item.meta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden">
            <div className="marquee-right flex w-max gap-4">
              {[...CLIENT_ROW_TWO, ...CLIENT_ROW_TWO].map((item, idx) => (
                <div
                  key={`r2-${idx}-${item.name}`}
                  className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${item.color}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[13.5px] font-semibold leading-tight text-[#0A1322] whitespace-nowrap">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-[11.5px] text-slate-500 whitespace-nowrap">
                      {item.meta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="mt-20 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl lg:text-[42px]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            What They&rsquo;re Saying About{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              Maha Digital Hub
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
            Over 50+ businesses across Hyderabad and India scaled &mdash; every
            project delivered with care, precision, and zero compromise on
            quality.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:shadow-indigo-600/35"
            >
              <Plus className="h-3.5 w-3.5" />
              Write a Review
            </button>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A1322] shadow-2xs transition hover:border-indigo-300 hover:text-[#4F46E5]"
            >
              Complaints &amp; Suggestions
            </a>
          </div>
        </div>

        <div className="marquee-wrap relative mt-10">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFF] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFF] to-transparent sm:w-28" />
          <div className="marquee-left flex w-max gap-5 py-2">
            {[...reviews, ...reviews].map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                className="flex w-[330px] shrink-0 flex-col justify-between rounded-2xl border border-indigo-100/80 bg-white p-6 shadow-md shadow-indigo-950/5 transition hover:border-indigo-200 hover:shadow-lg sm:w-[370px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified Client
                    </span>
                  </div>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-[#4B5563]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#0A1322]">
                      {t.name}
                    </div>
                    <div className="truncate text-[11.5px] text-[#64748B]">
                      {t.role}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-[10.5px] font-semibold text-[#4F46E5]">
                    {t.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {reviewModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-modal-title"
          >
            <div className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3
                  id="review-modal-title"
                  className="text-lg font-extrabold text-[#0A1322]"
                  style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                >
                  Share Your Experience
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="rounded-full px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  Close
                </button>
              </div>
              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewForm.name}
                    onChange={(e) =>
                      setReviewForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="e.g. Vikram Rao"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                      Role / Business
                    </label>
                    <input
                      type="text"
                      value={reviewForm.role}
                      onChange={(e) =>
                        setReviewForm((f) => ({ ...f, role: e.target.value }))
                      }
                      placeholder="Founder, Studio X"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                      Service
                    </label>
                    <select
                      value={reviewForm.service}
                      onChange={(e) =>
                        setReviewForm((f) => ({
                          ...f,
                          service: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                    >
                      <option>Website &amp; SEO</option>
                      <option>Meta &amp; Google Ads</option>
                      <option>Social Media &amp; Reels</option>
                      <option>GMB Optimization</option>
                      <option>Custom Storefront</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={reviewForm.quote}
                    onChange={(e) =>
                      setReviewForm((f) => ({ ...f, quote: e.target.value }))
                    }
                    placeholder="How did Maha Digital Hub help your business grow?"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-5 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/25"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
