import { useState } from 'react';
import {
  ArrowRight,
  Lock,
  ShoppingBag,
  Minus,
  Plus,
  CheckCircle2,
} from 'lucide-react';

const CATALOG_ITEMS = [
  {
    name: 'The Éloraine Coat',
    meta: 'Camel wool · XS–XL',
    price: '₹18,400',
  },
  {
    name: 'The Slip Dress',
    meta: 'Ivory silk · XS–L',
    price: '₹12,900',
  },
  {
    name: 'The Scarf',
    meta: 'Oat cashmere · One size',
    price: '₹6,200',
  },
  {
    name: 'The Trench',
    meta: 'Stone cotton · XS–XL',
    price: '₹21,700',
  },
];

const ADMIN_TABS = [
  {
    id: 'products',
    label: 'Products list',
    heading: 'Catalog & low-stock alerts',
    metrics: [
      { label: 'Live', value: '19' },
      { label: 'Low stock', value: '3' },
      { label: 'Drafts', value: '5' },
    ],
    detail: 'The Trench · Stone cotton · ₹21,700 · 5 in stock',
  },
  {
    id: 'create',
    label: 'Create product',
    heading: 'Structured variant & SKU builder',
    metrics: [
      { label: 'Sizes', value: 'XS–XL' },
      { label: 'Tax class', value: 'GST 12%' },
      { label: 'Status', value: 'Validated' },
    ],
    detail: 'Automatic slug generation, image optimization & price validation.',
  },
  {
    id: 'orders',
    label: 'Order detail',
    heading: 'Webhook-verified order timeline',
    metrics: [
      { label: 'Payment', value: 'Captured' },
      { label: 'Method', value: 'UPI / Card' },
      { label: 'Fulfillment', value: 'Ready' },
    ],
    detail: 'Order #EL-1042 · Ananya R. · ₹24,600 · Automated invoice sent.',
  },
  {
    id: 'cms',
    label: 'CMS edit',
    heading: 'Zero-deploy editorial updates',
    metrics: [
      { label: 'Hero banner', value: 'Published' },
      { label: 'Lookbook', value: '24 items' },
      { label: 'SEO Meta', value: '100/100' },
    ],
    detail: 'Edit seasonal copy, banners, and shipping thresholds directly.',
  },
];

const SANDBOX_PRODUCTS = [
  { id: 'coat', name: 'Structured Cashmere-Wool Coat', price: 240 },
  { id: 'shirt', name: 'Draped Mulberry Silk Shirt', price: 135 },
];

export default function CaseStudyContent({ onNavigate }) {
  const [adminTab, setAdminTab] = useState('products');
  const [sandboxProductId, setSandboxProductId] = useState('coat');
  const [sandboxSize, setSandboxSize] = useState('M');
  const [sandboxQty, setSandboxQty] = useState(1);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const selectedAdmin = ADMIN_TABS.find((t) => t.id === adminTab);
  const selectedSandboxProduct = SANDBOX_PRODUCTS.find(
    (p) => p.id === sandboxProductId
  );
  const subtotal = selectedSandboxProduct.price * sandboxQty;

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#374151] uppercase">
              Concept Project &mdash; Self-Initiated. Not A Paid Client Engagement.
            </div>

            <h1
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Concept flagship: Éloraine de Lys
            </h1>

            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
              A self-initiated luxury fashion storefront concept showing how I
              bridge calm editorial merchandising with fast mobile purchasing
              &mdash; without heavy theme scripts or third-party app bloat.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#case-admin"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('case-admin')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full bg-[#0A1322] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#1A2438]"
              >
                Inspect admin &amp; CMS
              </a>
              <a
                href="#concept-demo"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('concept-demo')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full border border-slate-200 bg-white px-6 py-3 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-50"
              >
                Try cart sandbox
              </a>
              <a
                href="/contact?type=E-commerce"
                onClick={(e) => handleNav(e, '/contact?type=E-commerce')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5244F2] hover:text-[#4335E0] px-2"
              >
                <span>Discuss a similar store</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Full Storefront Preview Window */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-[#E6E4DF] bg-[#FAF8F5] shadow-lg shadow-slate-900/5">
            <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-5 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3.5 py-1 text-[11.5px] text-slate-500">
                <Lock className="h-3 w-3 text-emerald-500" />
                <span>eloraine.mahadigitalhub.com/new-in</span>
              </div>
              <div className="w-8" />
            </div>

            <div className="bg-stone-900 py-1.5 text-center text-[10px] font-semibold tracking-[0.18em] text-stone-200 uppercase">
              Complimentary shipping on orders over ₹10,000 &middot; Made in
              small runs
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
              {CATALOG_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-stone-200/80 bg-white p-4 flex flex-col justify-between"
                >
                  <div className="aspect-[4/4.2] rounded-xl bg-gradient-to-br from-[#DED3C4] to-[#B7A389] mb-4 flex items-end p-3">
                    <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-stone-800">
                      Small Run
                    </span>
                  </div>
                  <div>
                    <div
                      className="text-[16px] font-medium text-stone-900"
                      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                    >
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-[12px] text-stone-500">
                      {item.meta}
                    </div>
                    <div className="mt-2 font-bold text-stone-900">
                      {item.price}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 01, 02, 03 Narrative */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] space-y-12 px-6 sm:px-10 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8">
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                01 &middot; The Brief
              </div>
              <h2 className="mt-3 text-[24px] font-bold text-[#0A1322]">
                What a brand like this needs
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#525866]">
                Boutique fashion labels lose conversions when forced into bloated
                storefront templates. They need calm editorial breathing room,
                instant size-to-bag selection on mobile, and local UPI + card
                support without paying monthly plugin taxes.
              </p>
            </div>

            <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8">
              <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
                02 &middot; Approach
              </div>
              <h2 className="mt-3 text-[24px] font-bold text-[#0A1322]">
                Typography, rhythm &amp; 1-tap cart UX
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#525866]">
                Paired refined serif merchandising with crisp geometric controls.
                Variant selection updates stock availability immediately, while a
                slide-out cart keeps shoppers in flow rather than bouncing
                across slow page reloads.
              </p>
            </div>
          </div>

          {/* 03 Build Notes */}
          <div>
            <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
              03 &middot; Build Notes
            </div>
            <h2 className="mt-2 text-[26px] font-bold text-[#0A1322]">
              Technical structure underneath the storefront
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Next.js App Router',
                  desc: 'Server-rendered catalog pages with static edge caching and zero unused client JavaScript.',
                },
                {
                  title: 'Edge database & API',
                  desc: 'Turso / Postgres inventory validation so stock counts stay atomic during simultaneous checkouts.',
                },
                {
                  title: 'Clean checkout flow',
                  desc: 'Webhook-verified Stripe and Razorpay / UPI sessions with automated PDF invoice generation.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[#E6E4DF] bg-white p-6"
                >
                  <h3 className="text-[17px] font-bold text-[#0A1322]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#525866]">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dark Admin Switcher Showcase */}
      <section id="case-admin" className="bg-[#111111] py-20 text-white">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-slate-200 uppercase">
              Under The Hood
            </div>
            <h2
              className="text-[clamp(2rem,3.4vw,2.85rem)] font-bold text-white"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              The admin is the product.
            </h2>
            <p className="mt-3 text-[16px] text-slate-400">
              Inspect each admin &amp; CMS screen built for day-to-day store
              operations.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8">
            <h3 className="text-[18px] font-bold text-white">
              Inspect each admin &amp; CMS screen
            </h3>

            {/* 4-Tab Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {ADMIN_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdminTab(tab.id)}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    adminTab === tab.id
                      ? 'bg-[#5244F2] text-white'
                      : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Active Admin Panel */}
            <div className="mt-6 rounded-2xl bg-white p-6 text-[#0A1322]">
              <div className="text-[19px] font-bold">
                {selectedAdmin.heading}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {selectedAdmin.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <div className="text-[12px] font-medium text-slate-500">
                      {m.label}
                    </div>
                    <div className="mt-1 text-[22px] font-bold text-[#0A1322]">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-[#F5F7FA] px-4 py-3 text-[13.5px] font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{selectedAdmin.detail}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 Engineering Standards + 05 Reflection */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] grid gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8">
            <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
              04 &middot; Engineering Standards
            </div>
            <h2 className="mt-3 text-[24px] font-bold text-[#0A1322]">
              What production builds target
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-[#525866]">
              <li>&bull; 90+ Lighthouse mobile performance scores</li>
              <li>&bull; WCAG AA contrast &amp; full keyboard navigation</li>
              <li>&bull; Reduced-motion fallbacks for accessibility</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-8">
            <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
              05 &middot; Real-Client Reflection
            </div>
            <h2 className="mt-3 text-[24px] font-bold text-[#0A1322]">
              What I&rsquo;d adapt for a paying brand launch
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-[#525866]">
              <li>&bull; Real warehouse &amp; courier API inventory sync</li>
              <li>&bull; Automated multi-currency localization (INR / USD / EUR)</li>
              <li>&bull; Live Stripe / Razorpay production webhook alerts</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 06 Interactive Concept Cart Sandbox */}
      <section
        id="concept-demo"
        className="border-t border-[#E6E4DF] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="text-[11px] font-semibold tracking-[0.18em] text-[#5244F2] uppercase">
            06 &middot; Live Concept Demo
          </div>
          <h2 className="mt-2 text-[28px] font-bold text-[#0A1322]">
            Test the variant &amp; cart interaction
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Controls */}
            <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-6 lg:col-span-7 sm:p-8 space-y-6">
              <div>
                <div className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  1. Choose a piece
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SANDBOX_PRODUCTS.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setSandboxProductId(prod.id)}
                      className={`rounded-2xl border p-4 text-left transition-all ${
                        sandboxProductId === prod.id
                          ? 'border-[#5244F2] bg-white shadow-sm'
                          : 'border-[#E6E4DF] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="text-[14.5px] font-bold text-[#0A1322]">
                        {prod.name}
                      </div>
                      <div className="mt-1 text-[13.5px] font-semibold text-[#5244F2]">
                        ${prod.price}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                <div>
                  <div className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    2. Size
                  </div>
                  <div className="flex gap-2">
                    {['S', 'M', 'L'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSandboxSize(s)}
                        className={`h-10 w-10 rounded-xl text-[13px] font-semibold transition-colors ${
                          sandboxSize === s
                            ? 'bg-[#0A1322] text-white'
                            : 'border border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[12px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    3. Quantity
                  </div>
                  <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setSandboxQty((q) => Math.max(1, q - 1))}
                      className="p-1 text-slate-600 hover:text-[#0A1322]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-[14px] font-bold">
                      {sandboxQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSandboxQty((q) => q + 1)}
                      className="p-1 text-slate-600 hover:text-[#0A1322]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Bag Summary */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#111111] p-7 text-white lg:col-span-5 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-wider text-slate-400 uppercase">
                    Demo Bag Summary
                  </span>
                  <ShoppingBag className="h-4 w-4 text-slate-400" />
                </div>

                <div className="mt-6 border-b border-white/10 pb-5">
                  <div className="text-[17px] font-bold">
                    {selectedSandboxProduct.name}
                  </div>
                  <div className="mt-1 text-[13.5px] text-slate-400">
                    Size {sandboxSize} &times; {sandboxQty}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-[18px] font-bold">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
              </div>

              <a
                href="/contact?type=E-commerce"
                onClick={(e) => handleNav(e, '/contact?type=E-commerce')}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#5244F2] px-6 py-3.5 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
              >
                <span>Want this UX on your store? Let&rsquo;s talk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
