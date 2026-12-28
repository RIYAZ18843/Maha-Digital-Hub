import brandCrest from '../assets/maha-logo.svg';

const ROW_ONE = [
  {
    initials: 'EL',
    name: 'Éloraine Label',
    meta: 'D2C Storefront · Mumbai',
    color: 'bg-amber-500',
  },
  {
    initials: 'BB',
    name: 'Brew & Bean',
    meta: 'Hospitality Site · Hyderabad',
    color: 'bg-emerald-600',
  },
  {
    initials: 'GS',
    name: 'Glow Studio',
    meta: 'Clinic Booking · Bengaluru',
    color: 'bg-indigo-600',
  },
  {
    initials: 'FC',
    name: 'FitCore Club',
    meta: 'Memberships · Pune',
    color: 'bg-pink-600',
  },
  {
    initials: 'KP',
    name: 'KitePay SaaS',
    meta: 'Startup MVP · San Francisco',
    color: 'bg-blue-600',
  },
  {
    initials: 'VD',
    name: 'Veda Dental',
    meta: 'Booking & CMS · London',
    color: 'bg-violet-600',
  },
  {
    initials: 'NR',
    name: 'Noor Roasters',
    meta: 'E-Commerce · Dubai',
    color: 'bg-teal-600',
  },
  {
    initials: 'AV',
    name: 'Aarav Advisors',
    meta: 'Consulting Site · Singapore',
    color: 'bg-rose-500',
  },
];

const ROW_TWO = [
  {
    initials: 'AK',
    name: 'Arjun Kapoor',
    meta: 'SaaS Landing · Bengaluru',
    color: 'bg-sky-600',
  },
  {
    initials: 'SR',
    name: 'Sana Wellness',
    meta: 'Clinic & Intake · Delhi',
    color: 'bg-red-500',
  },
  {
    initials: 'NG',
    name: 'NexaGrid AI',
    meta: 'Startup MVP · Austin',
    color: 'bg-purple-600',
  },
  {
    initials: 'BD',
    name: 'Bloom Florals',
    meta: 'UPI Storefront · Chennai',
    color: 'bg-green-600',
  },
  {
    initials: 'PR',
    name: 'Peak Realty',
    meta: 'Lead Funnel · Hyderabad',
    color: 'bg-amber-600',
  },
  {
    initials: 'CS',
    name: 'Craft Studio',
    meta: 'Portfolio & CMS · Toronto',
    color: 'bg-lime-600',
  },
  {
    initials: 'MK',
    name: 'Mira Skincare',
    meta: 'D2C Store · Mumbai',
    color: 'bg-fuchsia-600',
  },
  {
    initials: 'LV',
    name: 'Loom Ventures',
    meta: 'Founder Site · New York',
    color: 'bg-blue-700',
  },
];

function MarqueeCard({ item }) {
  return (
    <div className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-[#5244F2]/40 hover:shadow-md min-w-[235px]">
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-xs ${item.color}`}
      >
        {item.initials}
      </span>
      <div className="min-w-0">
        <div className="truncate text-[13.5px] font-semibold text-[#0F172A]">
          {item.name}
        </div>
        <div className="truncate text-[11.5px] text-slate-500">{item.meta}</div>
      </div>
    </div>
  );
}

export default function TrustedMarquee() {
  return (
    <section className="border-t border-slate-100 bg-white py-16 lg:py-20 overflow-hidden">
      {/* Centered Header */}
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="mb-4 inline-flex items-center rounded-md bg-[#0A0F1A] px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-white uppercase">
          Built For Growth
        </div>

        <h2
          className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[-0.025em] text-[#0F172A] leading-[1.15]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Trusted by founders{' '}
          <span className="text-[#5E43F3]">across industries.</span>
        </h2>
      </div>

      {/* Dual Infinite Marquee Rows */}
      <div className="marquee-wrap relative mt-12">
        {/* Soft Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white via-white/85 to-transparent sm:w-44"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white via-white/85 to-transparent sm:w-44"
        />

        {/* Center Floating Glowing Brand Badge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_10px_32px_rgba(94,67,243,0.35)] ring-4 ring-white">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#5E43F3]/10 border border-[#5E43F3]/25 p-1.5">
              <img
                src={brandCrest}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 py-2">
          {/* Row 1: Scrolls Left */}
          <div className="flex overflow-hidden">
            <div className="marquee-left flex w-max gap-4">
              {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                <MarqueeCard key={`r1-${idx}-${item.name}`} item={item} />
              ))}
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="flex overflow-hidden">
            <div className="marquee-right flex w-max gap-4">
              {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                <MarqueeCard key={`r2-${idx}-${item.name}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
