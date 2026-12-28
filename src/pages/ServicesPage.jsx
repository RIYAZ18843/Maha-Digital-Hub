import { ArrowRight, Check, X } from 'lucide-react';

const CATALOGUE = [
  {
    title: 'Business websites',
    timeline: '7–14 days',
    price: 'from $1,200 (Launch ₹99,000 · Growth ₹2,09,000)',
    desc: 'Custom multi-page sites for clinics, consultants, cafés, and service brands built to convert visitors into enquiries.',
    typeParam: 'Business+website',
    detailsPath: '/pricing',
  },
  {
    title: 'Startup landing pages',
    timeline: '7–10 days',
    price: 'from $1,500 (from ₹1,25,000)',
    desc: 'High-clarity launch pages with interactive product previews, waitlist/demo capture, and fast edge performance.',
    typeParam: 'Startup+landing+page',
    detailsPath: '/pricing',
  },
  {
    title: 'Startup MVPs',
    timeline: '2–4 weeks',
    price: 'from $4,500 (from ₹3,75,000)',
    desc: 'Working v1 web apps with auth, Turso/Postgres database, customer dashboard, and clean Git handover.',
    typeParam: 'Startup+MVP',
    detailsPath: '/pricing',
  },
  {
    title: 'E-commerce',
    timeline: '2–4 weeks',
    price: 'from $3,000 (from ₹2,50,000)',
    desc: 'Bespoke D2C storefronts with variant cart drawers, Stripe/Razorpay/UPI checkout, and admin inventory screens.',
    typeParam: 'E-commerce',
    detailsPath: '/case-study',
  },
  {
    title: 'Redesigns & rescues',
    timeline: '10–14 days',
    price: 'from $1,500 (from ₹1,25,000)',
    desc: 'Replace sluggish templates or broken agency builds with clean, fast, maintainable custom React/Next.js code.',
    typeParam: 'Redesign',
    detailsPath: '/pricing',
  },
  {
    title: 'Care plans',
    timeline: 'Ongoing',
    price: 'from $99/mo (from ₹8,000/mo)',
    desc: 'Optional monthly updates, monitoring, copy/page edits, and priority fixes — cancel anytime with 30 days notice.',
    typeParam: 'Care+plan',
    detailsPath: '/pricing',
  },
];

const INCLUDED = [
  'Custom responsive UI built from scratch',
  'Next.js / React + TypeScript with 100% code ownership',
  'Direct collaboration with Maha Laxmi (no account managers)',
  'On-page SEO metadata, schema, and clean URLs',
  'Accessibility checks & reduced-motion support',
  'Vercel deployment + analytics + Loom handover walkthrough',
  '14-day post-launch bug warranty',
];

const NOT_INCLUDED = [
  'Third-party SaaS subscriptions, domain fees, or paid APIs',
  'Brand naming, studio photography, or paid stock licenses',
  'Long-form copywriting from scratch without business notes',
  'Mid-build scope additions outside the signed fixed proposal',
];

export default function ServicesPage({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              Services
            </div>
            <h1
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Websites and MVPs built around your business.
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
              Two focused tracks &mdash; one for business owners who need an
              authoritative site quickly, and one for startup founders shipping
              their first product.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
              >
                <span>Start a project</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/pricing"
                onClick={(e) => handleNav(e, '/pricing')}
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-50"
              >
                Compare pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 Track Summary Cards */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-[1560px] grid gap-7 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                <span>Track 1 &middot; Business Owners</span>
                <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-slate-700 normal-case tracking-normal">
                  7&ndash;14 days
                </span>
              </div>
              <h2 className="mt-4 text-[26px] font-bold text-[#0A1322]">
                For Business Owners
              </h2>
              <div className="mt-1.5 text-[15px] font-semibold text-[#5244F2]">
                Starting from $1,200 (₹99,000)
              </div>
              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-[14.5px] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>Plain-English positioning that wins client trust</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>WhatsApp, calendar &amp; email enquiry routing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>Clean CMS handover + recorded walkthrough</span>
                </li>
              </ul>
            </div>
            <div className="mt-7">
              <a
                href="/contact?type=Business+website"
                onClick={(e) => handleNav(e, '/contact?type=Business+website')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0A1322] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1A2438]"
              >
                <span>Discuss a business website</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                <span>Track 2 &middot; Startup Founders</span>
                <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-slate-700 normal-case tracking-normal">
                  2&ndash;4 weeks
                </span>
              </div>
              <h2 className="mt-4 text-[26px] font-bold text-[#0A1322]">
                For Startup Founders
              </h2>
              <div className="mt-1.5 text-[15px] font-semibold text-[#5244F2]">
                Landing pages from $1,500 &middot; MVPs from $4,500
              </div>
              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-[14.5px] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>Auth, Turso/Postgres DB &amp; core workflows</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>Weekly staging links + async Loom walkthroughs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>Readable, maintainable TypeScript codebase</span>
                </li>
              </ul>
            </div>
            <div className="mt-7">
              <a
                href="/contact?type=Startup+MVP"
                onClick={(e) => handleNav(e, '/contact?type=Startup+MVP')}
                className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#4335E0]"
              >
                <span>Discuss a startup MVP</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Catalogue */}
      <section className="border-t border-[#E6E4DF] py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <h2
            className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#0A1322]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            All ways we can work together
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CATALOGUE.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-7"
              >
                <div>
                  <div className="text-[11.5px] font-semibold text-slate-500 uppercase tracking-wider">
                    {item.timeline}
                  </div>
                  <h3 className="mt-2 text-[20px] font-bold text-[#0A1322]">
                    {item.title}
                  </h3>
                  <div className="mt-1.5 text-[13.5px] font-semibold text-[#5244F2]">
                    {item.price}
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525866]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <a
                    href={`/contact?type=${item.typeParam}`}
                    onClick={(e) =>
                      handleNav(e, `/contact?type=${item.typeParam}`)
                    }
                    className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
                  >
                    <span>Start this project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={item.detailsPath}
                    onClick={(e) => handleNav(e, item.detailsPath)}
                    className="text-[13px] font-semibold text-slate-600 hover:text-[#0A1322]"
                  >
                    Details
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Included vs Not Included */}
      <section className="border-t border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] grid gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8">
            <h3 className="text-[20px] font-bold text-[#0A1322]">
              What&rsquo;s included in every build
            </h3>
            <ul className="mt-5 space-y-3">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14.5px] text-[#374151]"
                >
                  <Check className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8">
            <h3 className="text-[20px] font-bold text-[#0A1322]">
              What&rsquo;s not included (unless scoped)
            </h3>
            <ul className="mt-5 space-y-3">
              {NOT_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14.5px] text-[#525866]"
                >
                  <X className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-14 max-w-[1560px] px-6 text-center sm:px-10 lg:px-16">
          <h2 className="text-[26px] font-bold text-[#0A1322]">
            Not sure which track fits best?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
            >
              <span>Book a free 30-min call</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex items-center rounded-full border border-[#E6E4DF] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-50"
            >
              See concept work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
