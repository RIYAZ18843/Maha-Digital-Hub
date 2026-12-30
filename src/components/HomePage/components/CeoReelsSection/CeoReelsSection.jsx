import { Play, Phone, MessageCircle } from 'lucide-react';
import { HOMEPAGE_MEDIA, REELS_SHOWCASE } from '../../data';

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function CeoReelsSection() {
  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <div className="text-center">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Meet the{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              CEO
            </span>{' '}
            &bull; follow the journey
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Founder Card */}
          <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-5 shadow-lg shadow-indigo-950/5 sm:grid-cols-12 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl sm:col-span-5">
              <img
                src={HOMEPAGE_MEDIA.mahaLakshmiImg}
                alt="Maha Lakshmi — Founder & CEO, Maha Digital Hub"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
            <div className="sm:col-span-7">
              <span className="inline-block rounded-full bg-[#4F46E5] px-3 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                Founder &amp; CEO
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold text-[#0A1322]">
                Maha Lakshmi
              </h3>
              <p className="text-xs font-medium text-[#4F46E5]">
                Founder &amp; CEO, Maha Digital Hub
              </p>
              <p className="mt-3 text-xs italic leading-relaxed text-[#4B5563]">
                &ldquo;Marketing that pays for itself &mdash; that has been our
                only goal from day one.&rdquo;
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-indigo-100 pt-4 text-center">
                <div>
                  <div className="text-base font-extrabold text-[#4F46E5]">
                    50+
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase">
                    Clients
                  </div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-[#4F46E5]">
                    100%
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase">
                    Ownership
                  </div>
                </div>
                <div>
                  <div className="text-base font-extrabold text-[#4F46E5]">
                    Hyd
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400 uppercase">
                    India
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <a
                  href="tel:+919573636632"
                  aria-label="Call Maha Digital Hub"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://wa.me/919573636632"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp Maha Digital Hub"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-emerald-600 hover:bg-emerald-600 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://instagram.com/mahaaa_digital_hub"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-pink-600 hover:bg-pink-600 hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Instagram Reels Showcase */}
          <div className="rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-5 shadow-lg shadow-indigo-950/5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F97316] via-[#EC4899] to-[#7C3AED] text-white">
                  <InstagramIcon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0A1322]">
                    @mahaaa_digital_hub
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Instagram Reels &amp; Growth Tips
                  </div>
                </div>
              </div>
              <a
                href="https://instagram.com/mahaaa_digital_hub"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:opacity-90"
              >
                Follow
              </a>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {REELS_SHOWCASE.map((reel) => (
                <div
                  key={reel.title}
                  className="group relative aspect-[9/14] overflow-hidden rounded-2xl border border-indigo-100 bg-[#0A1322]"
                >
                  <img
                    src={reel.img}
                    alt={reel.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#4F46E5] shadow-md">
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 left-2.5 text-[11px] font-bold text-white">
                    {reel.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
