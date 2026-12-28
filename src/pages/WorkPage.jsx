import { ArrowRight, Lock, ShoppingBag, Coffee, Clock, Calendar, Dumbbell } from 'lucide-react';
import SelectedWork from '../components/SelectedWork';
import InsideEveryBuild from '../components/InsideEveryBuild';
import TwoWaysToWork from '../components/TwoWaysToWork';

const CONCEPT_BUILDS = [
  {
    num: '01 — D2C STOREFRONT',
    title: 'Éloraine',
    domain: 'eloraine.mahadigitalhub.com/shop/outerwear',
    description:
      'An editorial luxury outerwear storefront pairing calm merchandising with a 1-tap size selector, slide-out bag drawer, UPI + card checkout, and full admin backend.',
    tags: ['Variant cart', 'UPI + card', 'Admin', 'CMS'],
    scope: 'Storefront + admin',
    timeline: '11 days',
    stack: 'Next.js + TypeScript',
    ctaLabel: 'Read the build',
    ctaPath: '/case-study',
    preview: (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAF8F5]">
        <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-[10.5px] text-slate-500">
            <Lock className="h-2.5 w-2.5 text-emerald-500" />
            <span>eloraine.mahadigitalhub.com/shop/outerwear</span>
          </div>
          <div className="w-6" />
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-12 items-center">
          <div className="sm:col-span-7 space-y-2">
            <div className="text-[9px] font-semibold tracking-[0.18em] text-stone-500 uppercase">
              The Winter Edit &middot; 2026
            </div>
            <div
              className="text-[19px] font-medium text-stone-900 leading-tight"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Quiet clothes for loud rooms.
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[14px] font-bold text-stone-900">₹18,400</span>
              <span className="inline-flex items-center gap-1 rounded-md bg-stone-900 px-2.5 py-1 text-[10px] font-semibold text-white">
                <ShoppingBag className="h-3 w-3" /> Add to bag
              </span>
            </div>
          </div>
          <div className="sm:col-span-5 rounded-xl bg-gradient-to-br from-[#D6C7B2] via-[#B89F80] to-[#7D664D] p-3.5 text-white aspect-[4/3.5] flex flex-col justify-end">
            <span className="text-[9px] font-semibold tracking-[0.18em] uppercase">
              The Éloraine Coat
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '02 — HOSPITALITY',
    title: 'Brew & Bean',
    domain: 'brewandbean.in/menu',
    description:
      'A mobile-first neighborhood café site featuring a live morning menu, table booking flow, Jubilee Hills location hours, and instant order-ahead routing.',
    tags: ['Live menu', 'Table booking', 'Mobile-first'],
    scope: 'Site + booking',
    timeline: '6 days',
    stack: 'Next.js + CMS',
    ctaLabel: 'Build a site like this',
    ctaPath: '/contact?type=Business+website',
    preview: (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FBF9F5]">
        <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-[10.5px] text-slate-500">
            <Lock className="h-2.5 w-2.5 text-emerald-500" />
            <span>brewandbean.in/menu</span>
          </div>
          <div className="w-6" />
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-12 items-center">
          <div className="sm:col-span-6 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#2C1E14]">
              <Coffee className="h-3.5 w-3.5 text-amber-700" /> Brew &amp; Bean
            </div>
            <div
              className="text-[18px] font-semibold text-[#2C1E14] leading-tight"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
            >
              Slow coffee. Fast mornings.
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[10px] font-semibold text-amber-900">
              <Clock className="h-3 w-3" /> 7:30 AM &ndash; 8:00 PM
            </div>
          </div>
          <div className="sm:col-span-6 rounded-xl border border-stone-200 bg-white p-3 text-[11px] space-y-1.5">
            <div className="flex justify-between">
              <span>Filter coffee</span>
              <span className="font-semibold">₹180</span>
            </div>
            <div className="flex justify-between">
              <span>Cardamom bun</span>
              <span className="font-semibold">₹160</span>
            </div>
            <div className="flex justify-between">
              <span>Cortado</span>
              <span className="font-semibold">₹220</span>
            </div>
            <div className="flex justify-between">
              <span>Sourdough toast</span>
              <span className="font-semibold">₹260</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '03 — CLINIC BOOKING',
    title: 'Glow Studio',
    domain: 'glowstudio.clinic/book',
    description:
      'A calm dermatology and laser clinic booking flow with structured treatment menus, 30-minute consultation time slots, and automated WhatsApp routing.',
    tags: ['Treatment catalogue', 'Consult booking', 'WhatsApp routing'],
    scope: 'Site + booking',
    timeline: '8 days',
    stack: 'Next.js + CMS',
    ctaLabel: 'Build a site like this',
    ctaPath: '/contact?type=Business+website',
    preview: (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F9FAFB]">
        <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-[#F5F7FA] px-2.5 py-0.5 text-[10.5px] text-slate-500">
            <Lock className="h-2.5 w-2.5 text-emerald-500" />
            <span>glowstudio.clinic/book</span>
          </div>
          <div className="w-6" />
        </div>
        <div className="p-5 space-y-3">
          <div
            className="text-[19px] font-medium text-slate-900"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            Skin, in its own time.
          </div>
          <p className="text-[11.5px] text-slate-500">
            A quiet clinic for considered skin and laser consultations.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <Calendar className="h-3.5 w-3.5 text-[#5244F2]" />
            <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Consultation &middot; 30 min
            </span>
          </div>
          <div className="flex gap-2">
            {['10:00', '11:30', '15:00'].map((slot, i) => (
              <span
                key={slot}
                className={`rounded-lg px-3 py-1 text-[11px] font-semibold ${
                  i === 1
                    ? 'bg-[#0A1322] text-white'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}
              >
                {slot}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '04 — FITNESS & MEMBERSHIPS',
    title: 'FitCore',
    domain: 'fitcore.club/memberships',
    description:
      'A high-energy strength and conditioning studio site showcasing transparent membership tiers, daily open-gym hours, and friction-free trial pass capture.',
    tags: ['Memberships', 'Tier UX', 'Trial capture'],
    scope: 'Site + lead flow',
    timeline: '7 days',
    stack: 'Next.js + TypeScript',
    ctaLabel: 'Build a site like this',
    ctaPath: '/contact?type=Business+website',
    preview: (
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#0F172A] text-white">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#162033] px-3.5 py-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] text-slate-300">
            <Lock className="h-2.5 w-2.5 text-emerald-400" />
            <span>fitcore.club/memberships</span>
          </div>
          <div className="w-6" />
        </div>
        <div className="p-5 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-400 uppercase tracking-wider">
            <Dumbbell className="h-3.5 w-3.5" /> FitCore Club
          </div>
          <div className="text-[19px] font-bold leading-tight">
            Strength, without the noise.
          </div>
          <p className="text-[11.5px] text-slate-300">
            Small-group conditioning &amp; open gym &middot; 6 AM &ndash; 9 PM
            daily.
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] text-slate-400 uppercase">Monthly</div>
              <div className="text-[15px] font-bold">₹3,500</div>
            </div>
            <div className="rounded-xl border border-[#5244F2] bg-[#5244F2]/20 p-3">
              <div className="text-[10px] text-indigo-200 uppercase">
                Quarterly
              </div>
              <div className="text-[15px] font-bold">₹9,000</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

export default function WorkPage({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* Page Hero */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
                Work &middot; 4 Self-Initiated Concept Builds
              </div>
              <h1
                className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                Four builds. Storefronts, booking, and admin.
              </h1>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
                Self-initiated concept projects, not paid client work &mdash;
                built so you can inspect the layout craft, mobile
                responsiveness, and backend structure before hiring me.
              </p>
            </div>

            <a
              href="/case-study"
              onClick={(e) => handleNav(e, '/case-study')}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#5244F2] hover:text-[#4335E0] shrink-0"
            >
              <span>Start with Éloraine</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Selected Work 2x2 Interactive Previews */}
      <SelectedWork onNavigate={onNavigate} />

      {/* Inside Every Build (Admin & CMS Screens) */}
      <InsideEveryBuild onNavigate={onNavigate} />

      {/* 4 Concept Build Rows */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] space-y-10 px-6 sm:px-10 lg:px-16">
          {CONCEPT_BUILDS.map((item) => (
            <div
              key={item.title}
              className="grid items-center gap-8 rounded-3xl border border-[#E6E4DF] bg-white p-6 shadow-xs lg:grid-cols-12 lg:gap-12 lg:p-8"
            >
              <div className="lg:col-span-6">{item.preview}</div>

              <div className="lg:col-span-6 space-y-5">
                <div className="text-[11px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
                  {item.num}
                </div>
                <h2 className="text-[28px] font-bold text-[#0A1322]">
                  {item.title}
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[#525866]">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-[#F5F7FA] px-3 py-1 text-[12px] font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-4 text-[13px]">
                  <div>
                    <div className="text-slate-400">Scope</div>
                    <div className="font-semibold text-[#0A1322]">
                      {item.scope}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Built in</div>
                    <div className="font-semibold text-[#0A1322]">
                      {item.timeline}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Stack</div>
                    <div className="font-semibold text-[#0A1322]">
                      {item.stack}
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={item.ctaPath}
                    onClick={(e) => handleNav(e, item.ctaPath)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-6 py-3 text-[14px] font-semibold text-white transition-all hover:bg-[#4335E0]"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two Ways To Work (Tracks & Pricing) */}
      <TwoWaysToWork onNavigate={onNavigate} />

      {/* Bottom Founding Offer Banner */}
      <section className="bg-[#111111] py-16 text-white lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-slate-200 uppercase">
              Founding Offer &middot; 25% Off Through 31 January 2027
            </div>
            <h2
              className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-white"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              The next build could be yours.
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.7] text-slate-300">
              My first three founding clients get 25% off in exchange for an
              honest review and permission to publish the finished site.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#111111] hover:bg-slate-100"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/pricing"
                onClick={(e) => handleNav(e, '/pricing')}
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-[14px] font-semibold text-white hover:bg-white/10"
              >
                See pricing
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
