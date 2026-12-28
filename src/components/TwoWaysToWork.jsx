import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const TRACKS = [
  {
    index: '01 · BUSINESS OWNERS',
    timeline: '7–14 days',
    title: 'Business websites',
    price: 'Launch $1,200 (₹99,000) · Growth $2,500 (₹2,09,000)',
    description:
      'For clinics, consultants, cafés, and service businesses that need a credible site that wins enquiries.',
    bullets: [
      'Mobile-first custom pages with fast load times',
      'Booking calendar, WhatsApp, and email routing',
      'Easy-to-edit CMS + recorded handover walkthrough',
    ],
    ctaLabel: 'See business websites',
    ctaHref: '/services',
    terms: '50% to book · 50% on launch',
  },
  {
    index: '02 · STARTUP FOUNDERS',
    timeline: '2–4 weeks',
    title: 'Startup MVPs & Stores',
    price: 'Stores from $3,000 (₹2,50,000) · MVPs from $4,500 (₹3,75,000)',
    description:
      'For founders shipping a working v1 product or custom D2C storefront without hiring a full team.',
    bullets: [
      'Auth, Turso/Postgres database, and core workflows',
      'Customer dashboard + custom admin panel',
      'Stripe or Razorpay / UPI checkout integration',
    ],
    ctaLabel: 'See MVPs & stores',
    ctaHref: '/services',
    terms: '33 / 33 / 34 milestones',
  },
];

export default function TwoWaysToWork({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section
      id="services"
      className="border-t border-slate-100 bg-[#FAFAF8] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              Two Ways To Work
            </div>

            <h2
              className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.1]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Two tracks. One price list.
            </h2>

            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#525866] sm:text-[17px]">
              Every project is quoted from the same transparent catalogue &mdash;
              no separate menu and no &ldquo;it depends&rdquo; surprises.
            </p>
          </div>

          <a
            href="/pricing"
            onClick={(e) => handleNav(e, '/pricing')}
            className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#5244F2] transition-colors hover:text-[#4335E0] shrink-0"
          >
            <span>Full pricing</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Two Track Cards */}
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {TRACKS.map((track, idx) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-7 shadow-xs transition-shadow duration-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-9"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                  <span>{track.index}</span>
                  <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[11px] font-semibold text-slate-700 border border-slate-200/70 normal-case tracking-normal">
                    {track.timeline}
                  </span>
                </div>

                <h3 className="mt-5 text-[24px] font-bold tracking-tight text-[#0A1322]">
                  {track.title}
                </h3>

                <div className="mt-2 text-[15px] font-semibold text-[#5244F2]">
                  {track.price}
                </div>

                <p className="mt-4 text-[15.5px] leading-[1.65] text-[#525866]">
                  {track.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  {track.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] text-[#374151]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5244F2]/10 text-[#5244F2]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <a
                  href={track.ctaHref}
                  onClick={(e) => handleNav(e, '/services')}
                  className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
                >
                  <span>{track.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
                <span className="text-[12.5px] font-medium text-slate-500">
                  {track.terms}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Also Available Strip */}
        <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E4DF] bg-white px-6 py-4.5 sm:flex-row sm:items-center">
          <p className="text-[14px] text-[#4B5563]">
            <span className="font-semibold text-[#0A1322]">Also available:</span>{' '}
            Landing pages ($1,500) &middot; Redesigns &amp; rescues ($1,500)
            &middot; Care plans ($99/mo)
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
              className="text-[13.5px] font-semibold text-slate-700 hover:text-[#0A1322]"
            >
              All services
            </a>
            <a
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
            >
              <span>Compare pricing</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
