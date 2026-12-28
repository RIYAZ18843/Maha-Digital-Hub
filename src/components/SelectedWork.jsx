import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Lock,
  ShoppingBag,
  Coffee,
  Clock,
  Sparkles,
  Calendar,
} from 'lucide-react';

const SIZES = ['XS', 'S', 'M', 'L'];
const CONSULT_SLOTS = ['10:00', '11:30', '15:00'];

const CAFE_MENU = [
  { name: 'Filter coffee', price: '₹180' },
  { name: 'Cardamom bun', price: '₹160' },
  { name: 'Cortado', price: '₹220' },
  { name: 'Sourdough toast', price: '₹260' },
];

export default function SelectedWork({ onNavigate }) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [bagCount, setBagCount] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState('11:30');

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section
      id="work"
      className="border-t border-slate-100 bg-[#FAFAF8] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              Selected Work
            </div>

            <h2
              className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.1]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Proof, not promises.
            </h2>

            <p className="mt-3.5 text-[16px] leading-[1.65] text-[#525866] sm:text-[17px]">
              Three self-initiated concept builds &mdash; not paid client work.
              Inspect the storefronts, booking flows, and admin screens before
              hiring me.
            </p>
          </div>

          <a
            href="/work"
            onClick={(e) => handleNav(e, '/work')}
            className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#5244F2] transition-colors hover:text-[#4335E0] shrink-0"
          >
            <span>All concept work</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* 2x2 Grid */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {/* Card 1: Éloraine */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6"
          >
            {/* Browser Mockup */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAF8F5]">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-0.5 text-[11px] font-medium text-slate-500">
                  <Lock className="h-2.5 w-2.5 text-emerald-500" />
                  <span>eloraine.mahadigitalhub.com/shop/outerwear</span>
                </div>
                <div className="w-8" />
              </div>

              {/* Storefront Mini Nav */}
              <div className="flex items-center justify-between border-b border-stone-200/70 px-4 py-2.5 text-[9.5px] font-semibold tracking-[0.14em] text-stone-600 uppercase">
                <div className="flex items-center gap-3">
                  <span>Shop</span>
                  <span className="hidden sm:inline">Journal</span>
                </div>
                <span
                  className="text-[13px] font-medium tracking-[0.18em] text-stone-900"
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  ÉLORAINE
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:inline">Account</span>
                  <span className="inline-flex items-center gap-1 font-bold text-stone-900">
                    <ShoppingBag className="h-3 w-3" />
                    BAG ({bagCount})
                  </span>
                </div>
              </div>

              {/* Storefront Body */}
              <div className="grid gap-4 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="text-[9.5px] font-semibold tracking-[0.18em] text-stone-500 uppercase">
                    The Winter Edit &middot; 2026
                  </div>
                  <h4
                    className="text-[19px] font-medium leading-tight text-stone-900"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    Quiet clothes for loud rooms.
                  </h4>
                  <p className="text-[11.5px] leading-relaxed text-stone-500">
                    Wool, cashmere and silk cut in small runs. Twenty-four
                    pieces, no seasonal noise.
                  </p>

                  <div className="pt-1 flex items-center justify-between">
                    <span className="text-[14px] font-bold text-stone-900">
                      ₹18,400
                    </span>
                    <div className="flex items-center gap-1">
                      {SIZES.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                            selectedSize === size
                              ? 'bg-stone-900 text-white'
                              : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-400'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBagCount((c) => c + 1)}
                    className="w-full rounded-lg bg-stone-900 py-2 text-[10px] font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-stone-800 active:scale-[0.99]"
                  >
                    Add to bag
                  </button>
                </div>

                {/* Editorial Coat Visual Card */}
                <div className="sm:col-span-5">
                  <div className="relative flex aspect-[4/4.6] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#D6C7B2] via-[#B89F80] to-[#7D664D] p-3 text-white shadow-inner">
                    <div className="flex justify-end">
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold tracking-wider uppercase backdrop-blur-xs">
                        12 in stock
                      </span>
                    </div>
                    <div>
                      <div className="h-12 w-12 rounded-full bg-white/15 blur-xl" />
                      <div className="text-[9px] font-semibold tracking-[0.18em] text-white/85 uppercase">
                        The Éloraine Coat
                      </div>
                      <div className="text-[11px] text-white/75">
                        Camel &middot; Size {selectedSize}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-bold text-[#0A1322]">
                  Éloraine
                </h3>
                <p className="mt-1 text-[13.5px] text-slate-500">
                  D2C storefront &middot; Variant cart, UPI checkout &amp; admin
                </p>
              </div>
              <a
                href="/case-study"
                onClick={(e) => handleNav(e, '/case-study')}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0] shrink-0"
              >
                <span>Read build</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Card 2: Brew & Bean */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6"
          >
            {/* Browser Mockup */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FBF9F5]">
              <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-0.5 text-[11px] font-medium text-slate-500">
                  <Lock className="h-2.5 w-2.5 text-emerald-500" />
                  <span>brewandbean.in/menu</span>
                </div>
                <div className="w-8" />
              </div>

              {/* Café Mini Nav */}
              <div className="flex items-center justify-between border-b border-amber-900/10 px-4 py-2.5">
                <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#2C1E14]">
                  <Coffee className="h-3.5 w-3.5 text-amber-700" />
                  <span>Brew &amp; Bean</span>
                </div>
                <div className="flex items-center gap-3 text-[9.5px] font-semibold tracking-[0.14em] text-stone-600 uppercase">
                  <span>Menu</span>
                  <span>Visit</span>
                  <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 text-white">
                    Order
                  </span>
                </div>
              </div>

              {/* Café Body */}
              <div className="grid gap-4 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
                <div className="sm:col-span-6 space-y-2.5">
                  <h4
                    className="text-[19px] font-semibold leading-tight text-[#2C1E14]"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    Slow coffee. Fast mornings.
                  </h4>
                  <p className="text-[11.5px] leading-relaxed text-stone-600">
                    Single-origin espresso and warm bread on Jubilee Hills Rd
                    No. 5.
                  </p>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/70 px-2.5 py-1 text-[10px] font-semibold text-amber-900">
                    <Clock className="h-3 w-3" />
                    <span>Open daily &middot; 7:30 AM &ndash; 8:00 PM</span>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-3 py-1.5 text-[10.5px] font-semibold text-white">
                      Order ahead <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>

                {/* Live Menu Board */}
                <div className="sm:col-span-6 rounded-xl border border-stone-200/80 bg-white p-3 shadow-2xs">
                  <div className="mb-2 flex items-center justify-between text-[9.5px] font-semibold tracking-[0.14em] text-stone-400 uppercase">
                    <span>Morning Counter</span>
                    <span className="text-emerald-600">Live</span>
                  </div>
                  <div className="divide-y divide-stone-100">
                    {CAFE_MENU.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between py-1.5 text-[11.5px]"
                      >
                        <span className="font-medium text-stone-800">
                          {item.name}
                        </span>
                        <span className="font-semibold text-stone-900">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-bold text-[#0A1322]">
                  Brew &amp; Bean
                </h3>
                <p className="mt-1 text-[13.5px] text-slate-500">
                  Hospitality &middot; Live menu, table booking &amp; mobile
                  hours
                </p>
              </div>
              <a
                href="/work"
                onClick={(e) => handleNav(e, '/work')}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0] shrink-0"
              >
                <span>See work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Card 3: Glow Studio */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="group flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-5 shadow-xs transition-shadow duration-200 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6"
          >
            {/* Browser Mockup */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F9FAFB]">
              <div className="flex items-center justify-between border-b border-slate-200/70 bg-white px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                  <span className="h-2 w-2 rounded-full bg-slate-300" />
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-0.5 text-[11px] font-medium text-slate-500">
                  <Lock className="h-2.5 w-2.5 text-emerald-500" />
                  <span>glowstudio.clinic/book</span>
                </div>
                <div className="w-8" />
              </div>

              {/* Clinic Mini Nav */}
              <div className="flex items-center justify-between border-b border-slate-200/60 px-4 py-2.5 text-[9.5px] font-semibold tracking-[0.14em] text-slate-600 uppercase">
                <span className="font-bold text-slate-900">Glow Studio</span>
                <div className="flex items-center gap-3">
                  <span>Treatments</span>
                  <span className="hidden sm:inline">Team</span>
                  <span className="rounded-full bg-[#0A1322] px-2.5 py-0.5 text-white">
                    Book
                  </span>
                </div>
              </div>

              {/* Clinic Body */}
              <div className="grid gap-4 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
                <div className="sm:col-span-7 space-y-2.5">
                  <h4
                    className="text-[19px] font-medium leading-tight text-slate-900"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    Skin, in its own time.
                  </h4>
                  <p className="text-[11.5px] leading-relaxed text-slate-500">
                    A quiet clinic for considered skin and laser consultations.
                  </p>

                  <div className="pt-1">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                      <Calendar className="h-3 w-3 text-[#5244F2]" />
                      <span>Consultation &middot; 30 min</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {CONSULT_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all ${
                            selectedSlot === slot
                              ? 'bg-[#0A1322] text-white shadow-xs'
                              : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Minimalist Clinic Interior Card */}
                <div className="sm:col-span-5">
                  <div className="relative flex aspect-[4/4.4] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#EDE9E3] via-[#DFD8CE] to-[#C8BEB0] p-3.5 text-stone-800">
                    <div className="inline-flex w-fit items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-semibold text-stone-700 backdrop-blur-xs">
                      <Sparkles className="h-2.5 w-2.5 text-[#5244F2]" />
                      <span>Dr. A. Mehta</span>
                    </div>
                    <div className="rounded-lg bg-white/85 p-2.5 backdrop-blur-xs shadow-2xs">
                      <div className="text-[9.5px] font-semibold text-stone-500 uppercase">
                        Selected Slot
                      </div>
                      <div className="text-[12px] font-bold text-stone-900">
                        Tomorrow &middot; {selectedSlot}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-[20px] font-bold text-[#0A1322]">
                  Glow Studio
                </h3>
                <p className="mt-1 text-[13.5px] text-slate-500">
                  Clinic booking &middot; Treatment menu &amp; consult routing
                </p>
              </div>
              <a
                href="/work"
                onClick={(e) => handleNav(e, '/work')}
                className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0] shrink-0"
              >
                <span>See work</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Card 4: Dark Promo Card — Your business here. */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="flex flex-col justify-between rounded-3xl bg-[#111111] p-7 text-white shadow-xl shadow-slate-900/10 sm:p-9"
          >
            <div>
              <div className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-semibold tracking-[0.18em] text-slate-200 uppercase">
                Next Build
              </div>

              <h3
                className="mt-6 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                Your business here.
              </h3>

              <p className="mt-4 max-w-md text-[15.5px] leading-[1.7] text-slate-300">
                Onboarding my first 3 founding clients at 25% off. Same scope
                and handover in exchange for an honest review and permission to
                publish the build.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="inline-flex items-center gap-2 text-[13.5px] font-medium text-slate-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>3 founding slots open</span>
              </div>

              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#111111] transition-all duration-150 hover:bg-slate-100 active:scale-[0.98]"
              >
                <span>Claim one</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
