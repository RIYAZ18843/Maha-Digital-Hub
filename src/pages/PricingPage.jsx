import { useState } from 'react';
import { ArrowRight, Check, Plus, Minus } from 'lucide-react';

const PACKAGES = [
  {
    name: 'Launch',
    timeline: '7–10 days',
    usd: '$1,200',
    inr: '₹99,000',
    foundingUsd: '$900',
    foundingInr: '₹74,250',
    highlighted: false,
    desc: 'For service businesses and solo founders who need a sharp, credible custom site live fast.',
    bullets: [
      'Up to 5 responsive custom pages',
      'Enquiry form, booking calendar & WhatsApp routing',
      'On-page SEO basics & fast load times',
      'Vercel deployment + 14-day bug warranty',
    ],
    ctaLabel: 'Start with Launch',
    ctaPath: '/contact?type=Business+website&budget=%241%2C200%E2%80%93%241%2C500',
  },
  {
    name: 'Growth',
    timeline: '10–14 days',
    usd: '$2,500',
    inr: '₹2,09,000',
    foundingUsd: '$1,875',
    foundingInr: '₹1,56,750',
    highlighted: true,
    desc: 'For growing businesses wanting full CMS editing, custom intake workflows, and top performance.',
    bullets: [
      '8–10 custom pages + structured CMS',
      'Recorded handover walkthrough to edit content yourself',
      'Custom lead intake, booking & email routing',
      'Performance & WCAG accessibility tuning',
      '100% code ownership + 14-day bug warranty',
    ],
    ctaLabel: 'Start with Growth',
    ctaPath: '/contact?type=Business+website&budget=%241%2C500%E2%80%93%243%2C000',
  },
  {
    name: 'Startup MVP',
    timeline: '2–4 weeks',
    usd: '$4,500',
    inr: '₹3,75,000',
    foundingUsd: '$3,375',
    foundingInr: '₹2,81,250',
    highlighted: false,
    desc: 'For founders shipping a real working v1 product with auth, database, and admin dashboard.',
    bullets: [
      'Full-stack Next.js & TypeScript application',
      'User auth + Turso / Postgres relational database',
      'Customer dashboard + custom admin panel',
      'Stripe or Razorpay billing integration',
      'Weekly staging links + full Git handover',
    ],
    ctaLabel: 'Start a Startup MVP',
    ctaPath: '/contact?type=Startup+MVP&budget=%243%2C000%E2%80%93%246%2C000',
  },
  {
    name: 'E-commerce',
    timeline: '2–4 weeks',
    usd: 'From $3,000',
    inr: 'From ₹2,50,000',
    foundingUsd: 'From $2,250',
    foundingInr: 'From ₹1,87,500',
    highlighted: false,
    desc: 'Custom D2C storefronts without heavy Shopify theme bloat or recurring app commissions.',
    bullets: [
      'Catalog, filters, size/color variants & stock tracking',
      '1-tap slide-out cart drawer UX',
      'Stripe, PayPal, Razorpay & UPI checkout',
      'Order confirmation emails + admin product editing',
      'Zero plugin overhead + 14-day bug warranty',
    ],
    ctaLabel: 'Start an E-commerce build',
    ctaPath: '/contact?type=E-commerce&budget=%243%2C000%E2%80%93%246%2C000',
  },
];

const PRICING_FAQS = [
  {
    q: 'Why are USD and INR prices rounded differently?',
    a: 'Both currencies reflect static local-market equivalents so Indian and international clients get predictable, transparent fixed pricing without daily exchange-rate fluctuations.',
  },
  {
    q: 'How do the payment milestones work?',
    a: '7–14 day website builds (Launch & Growth) are split 50% upfront to book your slot and 50% on launch. 2–4 week Startup MVPs and E-commerce builds use 33% / 33% / 34% milestones.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'For international clients: Wise, Stripe, and PayPal. For Indian businesses and founders: UPI, NEFT, and IMPS bank transfers.',
  },
  {
    q: 'Do I have to sign up for a monthly Care plan?',
    a: 'No. Every build includes full code ownership, a recorded CMS handover walkthrough, and a 14-day bug warranty. Care plans ($99/mo or ₹8,000/mo) are completely optional.',
  },
];

export default function PricingPage({ onNavigate }) {
  const [currency, setCurrency] = useState('USD');
  const [openFaq, setOpenFaq] = useState(0);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const isUSD = currency === 'USD';

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero + Currency Toggle */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
                Pricing
              </div>
              <h1
                className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                Clear, fixed pricing before we start.
              </h1>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
                No surprise hourly billing and no lock-in retainers. You know
                the exact cost and launch timeline before work begins.
              </p>
            </div>

            {/* Currency Toggle */}
            <div className="inline-flex rounded-full border border-slate-200 bg-[#F5F7FA] p-1.5 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  isUSD
                    ? 'bg-[#0A1322] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0A1322]'
                }`}
              >
                USD ($) &middot; International
              </button>
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                  !isUSD
                    ? 'bg-[#0A1322] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0A1322]'
                }`}
              >
                INR (₹) &middot; India
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Package Cards (2x2) */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-[1560px] grid gap-7 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex flex-col justify-between rounded-3xl border bg-white p-8 transition-shadow ${
                pkg.highlighted
                  ? 'border-[#5244F2] ring-1 ring-[#5244F2]/20 shadow-lg shadow-[#5244F2]/5'
                  : 'border-[#E6E4DF] shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-bold tracking-[0.14em] text-slate-500 uppercase">
                    {pkg.timeline}
                  </span>
                  {pkg.highlighted && (
                    <span className="rounded-full bg-[#5244F2]/10 px-3 py-1 text-[11px] font-semibold text-[#5244F2]">
                      Most Popular
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-[26px] font-bold text-[#0A1322]">
                  {pkg.name}
                </h2>

                <div className="mt-2 flex flex-wrap items-baseline gap-3">
                  <span className="text-[32px] font-bold tracking-tight text-[#0A1322]">
                    {isUSD ? pkg.usd : pkg.inr}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-[12px] font-semibold text-emerald-700">
                    Founding rate: {isUSD ? pkg.foundingUsd : pkg.foundingInr}
                  </span>
                </div>

                <p className="mt-4 text-[15px] leading-[1.65] text-[#525866]">
                  {pkg.desc}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  {pkg.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 text-[14.5px] text-[#374151]"
                    >
                      <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={pkg.ctaPath}
                  onClick={(e) => handleNav(e, pkg.ctaPath)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold transition-all ${
                    pkg.highlighted
                      ? 'bg-[#5244F2] text-white hover:bg-[#4335E0]'
                      : 'border border-[#E6E4DF] bg-[#FAFAF8] text-[#0A1322] hover:bg-slate-100'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Care Plan & Founding Offer Banners */}
      <section className="pb-16">
        <div className="mx-auto w-full max-w-[1560px] space-y-6 px-6 sm:px-10 lg:px-16">
          <div
            id="care-plans"
            className="flex flex-col justify-between gap-6 rounded-3xl border border-[#E6E4DF] bg-white p-8 md:flex-row md:items-center"
          >
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                Optional Ongoing Support
              </div>
              <h2 className="mt-2 text-[24px] font-bold text-[#0A1322]">
                Care plan &mdash; {isUSD ? '$99/mo' : '₹8,000/mo'}
              </h2>
              <p className="mt-2 text-[15px] text-[#525866]">
                Monthly copy/page updates, uptime monitoring, and priority bug
                fixes. Cancel anytime with 30 days notice.
              </p>
            </div>
            <a
              href="/contact?type=Care+plan"
              onClick={(e) => handleNav(e, '/contact?type=Care+plan')}
              className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DF] bg-[#FAFAF8] px-6 py-3 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-100 shrink-0"
            >
              <span>Ask about a Care plan</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#111111] p-8 text-white md:flex-row md:items-center">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-emerald-400 uppercase">
                Founding Client Offer &middot; 25% Off
              </div>
              <h2 className="mt-2 text-[24px] font-bold">
                25% off for the next 3 projects.
              </h2>
              <p className="mt-2 text-[15px] text-slate-300">
                Launch at {isUSD ? '$900' : '₹74,250'} &middot; Growth at{' '}
                {isUSD ? '$1,875' : '₹1,56,750'}. Valid through 31 January 2027
                or until 3 projects are booked.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#111111] hover:bg-slate-100 shrink-0"
            >
              <span>Claim a founding slot</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* 3 Info Cards */}
          <div className="grid gap-6 pt-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E6E4DF] bg-white p-6">
              <h3 className="text-[17px] font-bold text-[#0A1322]">
                Always included
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-[#525866]">
                <li>&bull; 100% source code &amp; domain ownership</li>
                <li>&bull; Responsive mobile-first build</li>
                <li>&bull; Basic on-page SEO &amp; analytics</li>
                <li>&bull; Recorded CMS walkthrough</li>
                <li>&bull; 14-day bug warranty</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E6E4DF] bg-white p-6">
              <h3 className="text-[17px] font-bold text-[#0A1322]">
                Not included
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-[#525866]">
                <li>&bull; Domain &amp; third-party SaaS fees</li>
                <li>&bull; Studio photography or paid fonts</li>
                <li>&bull; Unscoped mid-project feature additions</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E6E4DF] bg-white p-6">
              <h3 className="text-[17px] font-bold text-[#0A1322]">
                Payment terms
              </h3>
              <ul className="mt-3 space-y-2 text-[14px] text-[#525866]">
                <li>&bull; 7&ndash;14 day websites: 50% / 50%</li>
                <li>&bull; 2&ndash;4 week MVPs &amp; stores: 33 / 33 / 34</li>
                <li>&bull; Wise, Stripe, PayPal, UPI / bank transfer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Common Pricing Questions */}
      <section className="border-t border-[#E6E4DF] bg-white py-16">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <h2 className="text-[26px] font-bold text-[#0A1322]">
            Common pricing questions
          </h2>

          <div className="mt-8 max-w-4xl divide-y divide-[#E6E4DF] border-t border-b border-[#E6E4DF]">
            {PRICING_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[16.5px] font-semibold text-[#0A1322]">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6E4DF]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-[15px] leading-[1.7] text-[#525866]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
