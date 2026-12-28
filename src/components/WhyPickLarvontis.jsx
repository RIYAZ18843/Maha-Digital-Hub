import { motion, useReducedMotion } from 'framer-motion';
import {
  Users,
  Target,
  Focus,
  Gauge,
  Search,
  Bot,
  BadgeIndianRupee,
  HeartHandshake,
} from 'lucide-react';

const DIFFERENCES = [
  {
    num: '01',
    stat: '1:1 Direct',
    title: 'Founder-Led Studio',
    description:
      'Direct accountability, clear process, and zero junior handoffs.',
    icon: Users,
  },
  {
    num: '02',
    stat: 'ROI Driven',
    title: 'Business Focused',
    description:
      'We design around revenue goals and leads, not empty design awards.',
    icon: Target,
  },
  {
    num: '03',
    stat: 'Zero Bloat',
    title: 'Conversion Optimized',
    description:
      'Every section earns its place with proof and clarity or gets cut.',
    icon: Focus,
  },
  {
    num: '04',
    stat: '< 1s Load',
    title: 'Lightning Fast',
    description:
      'Strict performance budgets keep pages loading under one second.',
    icon: Gauge,
  },
  {
    num: '05',
    stat: '99+ Core',
    title: 'SEO Ready',
    description:
      'Clean semantics, technical SEO, and JSON-LD schema shipped by default.',
    icon: Search,
  },
  {
    num: '06',
    stat: '24/7 Active',
    title: 'AI & Automations',
    description:
      'Booking, WhatsApp, and lead flows qualify and follow up automatically.',
    icon: Bot,
  },
  {
    num: '07',
    stat: '₹0 Retainer',
    title: 'Fixed Pricing',
    description:
      'Agency craft on a transparent written quote without monthly lock-in.',
    icon: BadgeIndianRupee,
  },
  {
    num: '08',
    stat: '< 2h Reply',
    title: 'Dedicated Support',
    description:
      'One direct point of contact with rapid responses and 14-day warranty.',
    icon: HeartHandshake,
  },
];

export default function WhyPickLarvontis() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0A0F1C] py-20 text-white lg:py-24">
      {/* Subtle Top Indigo & Sky Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(79,70,229,0.20),transparent_58%)]"
      />

      <div className="relative mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Centered Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#818CF8] uppercase">
            <span className="h-[1px] w-6 bg-[#4F46E5]" />
            <span>The Difference</span>
            <span className="h-[1px] w-6 bg-[#4F46E5]" />
          </div>

          <h2
            className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Why Businesses Pick{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] via-[#818CF8] to-[#A78BFA] bg-clip-text text-transparent">
              Maha Digital Hub.
            </span>
          </h2>

          <p className="mt-3.5 text-[15.5px] leading-[1.65] text-slate-400 sm:text-[16.5px]">
            Custom builds, one obsession: making your website the most
            profitable asset you own.
          </p>
        </motion.div>

        {/* Unified 4x2 Architectural Grid */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                }}
                className="group relative flex flex-col justify-between bg-[#0E1424] p-7 transition-colors duration-200 hover:bg-[#131B30] sm:p-8"
              >
                {/* Hover Radial Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-[#818CF8] transition-all duration-200 group-hover:border-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                      <Icon className="h-[18px] w-[18px] stroke-[1.85]" />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-indigo-300">
                      {item.stat}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[16.5px] font-semibold tracking-[-0.015em] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-400 transition-colors duration-200 group-hover:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {/* Animated Bottom Indigo Hairline Accent */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#4F46E5] to-sky-400 transition-all duration-300 group-hover:w-full"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
