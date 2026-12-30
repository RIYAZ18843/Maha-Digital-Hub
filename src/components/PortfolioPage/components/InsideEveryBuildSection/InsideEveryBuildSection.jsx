import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Download, CheckCircle2 } from 'lucide-react';

const PRODUCTS_LIST = [
  {
    name: 'The Éloraine Coat',
    meta: 'Camel · XS–XL',
    price: '₹18,400',
    status: 'Live',
  },
  {
    name: 'Silk Slip Dress',
    meta: 'Ivory · XS–L',
    price: '₹12,900',
    status: 'Live',
  },
  {
    name: 'Cashmere Scarf',
    meta: 'Oat · One size',
    price: '₹6,200',
    status: 'Draft',
  },
];

const ORDERS_LIST = [
  { id: '#EL-1042', customer: 'Ananya R.', total: '₹24,600', status: 'Paid' },
  {
    id: '#EL-1041',
    customer: 'James W.',
    total: '₹18,400',
    status: 'Shipped',
  },
  {
    id: '#EL-1040',
    customer: 'Meera K.',
    total: '₹12,900',
    status: 'To pack',
  },
  { id: '#EL-1039', customer: 'Lena F.', total: '₹31,300', status: 'Paid' },
];

export default function InsideEveryBuild({ onNavigate }) {
  const [productFilter, setProductFilter] = useState('All 24');
  const [orderFilter, setOrderFilter] = useState('All 38');
  const [publishedDemo, setPublishedDemo] = useState(false);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section id="inside-build" className="bg-[#111111] py-20 text-white lg:py-24">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-slate-200 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Inside Every Build</span>
            </div>

            <h2
              className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-white leading-[1.1]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              The part most portfolios never show you.
            </h2>

            <p className="mt-3.5 text-[16px] leading-[1.65] text-slate-400 sm:text-[17px]">
              Admin dashboards, product creation, order management, and simple
              CMS editing. Every screen below uses seeded concept demo data to
              show what you actually open after launch.
            </p>
          </div>

          <a
            href="/case-study"
            onClick={(e) => handleNav(e, '/case-study')}
            className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-white underline underline-offset-4 decoration-white/40 transition-colors hover:decoration-white shrink-0"
          >
            <span>Open the case study</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* 3 Admin Screen Frames */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {/* Screen 1: Products */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] p-3">
              {/* Frame Top Chrome */}
              <div className="mb-2.5 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  Products &middot; Concept demo
                </span>
              </div>

              {/* White UI Screen */}
              <div className="flex flex-1 flex-col justify-between rounded-xl bg-white p-4 text-[#111827]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-bold">Products</span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#111111] px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Plus className="h-3 w-3" /> New product
                    </span>
                  </div>

                  {/* Filter Tabs */}
                  <div className="mt-3 flex flex-wrap gap-1.5 border-b border-slate-100 pb-2.5">
                    {['All 24', 'Live 19', 'Draft 5', 'Stock'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setProductFilter(tab)}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          productFilter === tab
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Rows */}
                  <div className="mt-2 divide-y divide-slate-100">
                    {PRODUCTS_LIST.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between py-2.5 text-[12px]"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {item.meta}
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-semibold text-slate-900">
                            {item.price}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              item.status === 'Live'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
                  Showing 1&ndash;3 of 24 &middot; Demo data
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-[13.5px] font-medium text-slate-300">
              Products &mdash; variants, stock counts, and publish state.
            </p>
          </motion.div>

          {/* Screen 2: New Product */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] p-3">
              <div className="mb-2.5 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  New product &middot; Concept demo
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-xl bg-white p-4 text-[#111827]">
                <div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-bold">New product</div>
                      <div className="text-[10.5px] text-slate-500">
                        {publishedDemo
                          ? 'Published · Live on storefront'
                          : 'Draft · not visible yet'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPublishedDemo((p) => !p)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-white transition-colors ${
                        publishedDemo
                          ? 'bg-emerald-600 hover:bg-emerald-700'
                          : 'bg-[#5244F2] hover:bg-[#4335E0]'
                      }`}
                    >
                      {publishedDemo && <CheckCircle2 className="h-3 w-3" />}
                      <span>{publishedDemo ? 'Live' : 'Publish'}</span>
                    </button>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                      <div className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase">
                        Title
                      </div>
                      <div className="text-[12.5px] font-semibold text-slate-900">
                        The Éloraine Coat
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                        <div className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase">
                          Price
                        </div>
                        <div className="text-[12.5px] font-semibold text-slate-900">
                          ₹18,400
                        </div>
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                        <div className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase">
                          Stock
                        </div>
                        <div className="text-[12.5px] font-semibold text-slate-900">
                          12 units
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
                      <div className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase">
                        Variants
                      </div>
                      <div className="mt-0.5 text-[11.5px] font-medium text-slate-700">
                        Camel / XS (3 in stock), Camel / M (5 in stock)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
                  Validated price &amp; SKU before publish
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-[13.5px] font-medium text-slate-300">
              Product creation &mdash; title, price, variants, stock.
            </p>
          </motion.div>

          {/* Screen 3: Orders */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="flex flex-col"
          >
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A] p-3">
              <div className="mb-2.5 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                </div>
                <span className="text-[11px] font-medium text-slate-400">
                  Orders &middot; Concept demo
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between rounded-xl bg-white p-4 text-[#111827]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-bold">Orders</span>
                    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      <Download className="h-3 w-3" /> Export CSV
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 border-b border-slate-100 pb-2.5">
                    {['All 38', 'To pack 6', 'Shipped 21'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setOrderFilter(tab)}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          orderFilter === tab
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 divide-y divide-slate-100">
                    {ORDERS_LIST.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between py-2 text-[12px]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-slate-500">
                            {order.id}
                          </span>
                          <span className="font-medium text-slate-900">
                            {order.customer}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-semibold text-slate-900">
                            {order.total}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              order.status === 'Shipped'
                                ? 'bg-blue-50 text-blue-700'
                                : order.status === 'To pack'
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400">
                  Webhook-verified payments &middot; Demo data
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-[13.5px] font-medium text-slate-300">
              Orders &mdash; payment, packing, and tracking status.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
