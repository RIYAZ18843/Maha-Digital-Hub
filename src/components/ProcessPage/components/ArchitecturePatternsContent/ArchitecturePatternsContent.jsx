import { useState } from 'react';
import { ArrowRight, Search, MapPin, Shield, Code2 } from 'lucide-react';

const SAMPLE_ITEMS = [
  {
    category: 'Catalog',
    title: 'Structured Cashmere-Wool Coat',
    meta: '$240 · Concept',
  },
  {
    category: 'Catalog',
    title: 'Draped Mulberry Silk Shirt',
    meta: '$135 · Concept',
  },
  {
    category: 'Admin',
    title: 'Orders Export CSV',
    meta: 'Admin Action',
  },
];

export default function ArchitecturePatternsContent({ onNavigate }) {
  const [query, setQuery] = useState('coat');

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const filtered = SAMPLE_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              How I Build
            </div>
            <h1
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Technical architecture notes
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
              A closer look at the technical stack I use for custom web
              applications, storefronts, and startup MVPs &mdash; built for
              clean ownership, strong security, and fast load times.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Pattern Cards */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] grid gap-7 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          {/* Pattern 01 */}
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                Pattern 01
              </div>
              <h2 className="mt-2 text-[22px] font-bold text-[#0A1322]">
                Instant Command Search (Cmd+K)
              </h2>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
                  <Search className="h-4 w-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter sample command items"
                    className="w-full text-[13.5px] text-[#0A1322] focus:outline-none"
                    aria-label="Filter sample command items"
                  />
                  <span className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                    ESC
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {filtered.length > 0 ? (
                    filtered.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-[13px] border border-slate-100"
                      >
                        <div>
                          <span className="mr-2 rounded bg-[#5244F2]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#5244F2]">
                            {item.category}
                          </span>
                          <span className="font-semibold text-[#0A1322]">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-[12px] text-slate-500">
                          {item.meta}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="py-3 text-center text-[13px] text-slate-400">
                      No matching commands &mdash; try &ldquo;coat&rdquo;
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                Zero third-party indexing cost
              </span>
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                Keyboard accessible
              </span>
            </div>
          </div>

          {/* Pattern 02 */}
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                Pattern 02
              </div>
              <h2 className="mt-2 text-[22px] font-bold text-[#0A1322]">
                Turso LibSQL &amp; Location Inputs
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#525866]">
                Guarded postal address &amp; coordinate forms built on Drizzle
                ORM + edge SQLite without expensive Google Maps billing traps.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2.5 text-[13px]">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-600">
                    Address sync guard
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    State isolated
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-mono text-[12px]">
                  <MapPin className="h-3.5 w-3.5 text-[#5244F2]" />
                  <span>17.3850° N, 78.4867° E &middot; Hyderabad, IN</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                Turso LibSQL + Drizzle ORM
              </span>
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                Zero Google Maps fee lock-in
              </span>
            </div>
          </div>

          {/* Pattern 03 */}
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                Pattern 03
              </div>
              <h2 className="mt-2 text-[22px] font-bold text-[#0A1322]">
                HMAC Sessions &amp; Edge Verification
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#525866]">
                Stateless, tamper-proof session tokens paired with strict schema
                validation on every API route and webhook handler.
              </p>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-2 text-[13px]">
                <div className="flex items-center gap-2 font-semibold text-[#0A1322]">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span>Session integrity: HMAC-SHA256</span>
                </div>
                <div className="text-slate-600">
                  Validation: Strict Zod schemas on client &amp; server
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                HTTP-only cookies
              </span>
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[12px] font-semibold text-slate-700">
                Next.js Edge Proxy
              </span>
            </div>
          </div>

          {/* Pattern 04 */}
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                Pattern 04
              </div>
              <h2 className="mt-2 text-[22px] font-bold text-[#0A1322]">
                Maintainable Codebase for 100% Ownership
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  'Next.js App Router',
                  'Full Git Transfer',
                  'Accessible Defaults',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-[12.5px] font-semibold text-[#0A1322]"
                  >
                    <Code2 className="mb-1.5 h-4 w-4 text-[#5244F2]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-[13.5px] text-slate-600">
                Want to discuss architecture for your build?
              </span>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2]"
              >
                <span>Talk to me</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#E6E4DF] bg-white py-16 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-[26px] font-bold text-[#0A1322]">
            Need this level of technical rigor for your product?
          </h2>
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
