import { useState } from 'react';
import {
  ArrowRight,
  PhoneCall,
  ClipboardList,
  Mail,
  Clock,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import founderPortrait from '../assets/image.jpeg';

const PROJECT_NEEDS = [
  {
    id: 'business',
    label: 'Business Website',
    param: 'Business+website',
    timeline: '7–10 Days',
  },
  {
    id: 'ecommerce',
    label: 'D2C Storefront',
    param: 'E-commerce',
    timeline: '2–3 Weeks',
  },
  {
    id: 'mvp',
    label: 'Startup MVP / Web App',
    param: 'Startup+MVP',
    timeline: '2–4 Weeks',
  },
  {
    id: 'creator',
    label: 'Creator / Portfolio',
    param: 'Business+website',
    timeline: '7 Days',
  },
];

export default function FinalCTA({ onNavigate }) {
  const [selectedNeed, setSelectedNeed] = useState(PROJECT_NEEDS[0]);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const targetHref = `/contact?type=${selectedNeed.param}`;

  return (
    <section
      id="book-demo"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0A1322] p-7 text-white shadow-[0_28px_70px_-18px_rgba(10,19,34,0.42)] sm:p-10 lg:p-14">
          {/* Subtle Ambient Radial Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.28),transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(30,94,255,0.16),transparent_50%)]"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Headline + Interactive Project Need Selector */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-indigo-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Start Your Build</span>
              </div>

              <h2
                className="mt-4 text-[clamp(1.9rem,3.4vw,2.95rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Choose what your business needs{' '}
                <span className="text-[#818CF8]">in a website.</span>
              </h2>

              <p className="mt-3.5 max-w-xl text-[15px] leading-[1.65] text-slate-300 sm:text-[16px]">
                Select what you&rsquo;re planning to launch, then book a quick
                30-min call or request a developer callback to clarify every
                detail.
              </p>

              {/* Interactive Project Type Pills */}
              <div className="mt-6">
                <div className="mb-2.5 text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                  I want to build a:
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_NEEDS.map((need) => {
                    const isActive = selectedNeed.id === need.id;
                    return (
                      <button
                        key={need.id}
                        type="button"
                        onClick={() => setSelectedNeed(need)}
                        className={`rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-all duration-150 ${
                          isActive
                            ? 'border-[#6366F1] bg-[#4F46E5] text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.65)]'
                            : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white'
                        }`}
                      >
                        {need.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Founder Proof + Email Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <img
                    src={founderPortrait}
                    alt="Maha Laxmi, Founder of Maha Digital Hub"
                    className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-indigo-400/40"
                  />
                  <div>
                    <div className="text-[13px] font-semibold text-white">
                      Direct with Maha Laxmi &middot; Est. {selectedNeed.timeline}
                    </div>
                    <div className="text-[12px] text-slate-400">
                      Fixed quote in writing &middot; 100% code ownership
                    </div>
                  </div>
                </div>

                <a
                  href="mailto:hello@mahadigitalhub.com"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[12px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white lg:ml-auto"
                >
                  <Mail className="h-3.5 w-3.5 text-[#818CF8]" />
                  <span>hello@mahadigitalhub.com</span>
                </a>
              </div>
            </div>

            {/* Right Column: Dual Conversion Path Cards */}
            <div className="space-y-4 lg:col-span-6">
              {/* Primary Card: 1. Book a 30-Min Call */}
              <div className="rounded-2xl bg-white p-6 text-[#0A1322] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-[#4F46E5]">
                    <PhoneCall className="h-4 w-4" />
                    <span>OPTION 01 &middot; LIVE DISCOVERY CALL</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#4338CA]">
                    <Clock className="h-3 w-3" />
                    <span>30 Min &middot; Free</span>
                  </span>
                </div>

                <div className="mt-3.5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-[19px] font-bold tracking-tight text-[#0A1322]">
                      Book a 30-Min Strategy Call
                    </h3>
                    <p className="mt-1.5 max-w-md text-[13.5px] leading-[1.55] text-slate-600">
                      Discuss your{' '}
                      <strong className="font-semibold text-[#0A1322]">
                        {selectedNeed.label}
                      </strong>{' '}
                      goals directly with Maha Laxmi and get a fixed quote &amp;
                      roadmap.
                    </p>
                  </div>

                  <a
                    href={targetHref}
                    onClick={(e) => handleNav(e, targetHref)}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.5)] transition-all duration-150 hover:bg-[#4338CA]"
                  >
                    <span>Schedule Call</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              {/* Secondary Card: 2. Register / Enquire */}
              <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-xs sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-emerald-400">
                    <ClipboardList className="h-4 w-4" />
                    <span>OPTION 02 &middot; REGISTER / ENQUIRE</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Developer callback</span>
                  </span>
                </div>

                <div className="mt-3.5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-[19px] font-bold tracking-tight text-white">
                      Submit Brief for Callback
                    </h3>
                    <p className="mt-1.5 max-w-md text-[13.5px] leading-[1.55] text-slate-300">
                      Share your {selectedNeed.label.toLowerCase()} requirements
                      in 60 seconds &mdash; our developer will call you to
                      clarify every doubt.
                    </p>
                  </div>

                  <a
                    href={targetHref}
                    onClick={(e) => handleNav(e, targetHref)}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
