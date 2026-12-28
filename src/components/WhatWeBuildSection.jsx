import { motion, useReducedMotion } from 'framer-motion';
import {
  Store,
  Rocket,
  Coins,
  Sparkles,
  Search,
  ShieldCheck,
  LayoutDashboard,
  Headset,
  ArrowRight,
  Check,
  Database,
  Layers,
} from 'lucide-react';

const BUILD_TRACKS = [
  {
    num: '01',
    tag: 'D2C & Local Commerce',
    title: 'Business & Store Websites',
    desc: 'High-converting brand storefronts with live inventory, Razorpay/UPI & COD checkouts, and booking flows.',
    highlights: ['Live stock & catalog', 'Razorpay, UPI & COD', 'Order tracking'],
    path: '/services',
    icon: Store,
    iconBg: 'bg-indigo-50 text-[#4F46E5] ring-indigo-200/70 group-hover:bg-[#4F46E5] group-hover:text-white',
    pill: 'bg-indigo-50/80 text-[#4338CA] border-indigo-200/70',
  },
  {
    num: '02',
    tag: 'Full-Stack Products',
    title: 'Startup Websites & Web Apps',
    desc: 'Scalable MERN & Next.js web apps backed by MySQL and PostgreSQL — built with auth, dashboards, and clean APIs.',
    highlights: ['Next.js + MERN stack', 'MySQL & PostgreSQL', 'Google auth & roles'],
    path: '/services',
    icon: Rocket,
    iconBg: 'bg-sky-50 text-sky-700 ring-sky-200/70 group-hover:bg-sky-600 group-hover:text-white',
    pill: 'bg-sky-50/80 text-sky-700 border-sky-200/70',
  },
  {
    num: '03',
    tag: 'Revenue Tools',
    title: 'Online Tools You Can Earn From',
    desc: 'Monetizable SaaS utilities, interactive calculators, gated client portals, and recurring subscription products.',
    highlights: ['Subscription billing', 'Fast interactive UI', 'Usage analytics'],
    path: '/contact?type=Startup+MVP',
    icon: Coins,
    iconBg: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70 group-hover:bg-emerald-600 group-hover:text-white',
    pill: 'bg-emerald-50/80 text-emerald-700 border-emerald-200/70',
  },
  {
    num: '04',
    tag: 'Personal Brands',
    title: 'Influencer & Creator Portfolios',
    desc: 'Editorial media kits, brand deal booking hubs, live social feeds, and direct digital product checkouts.',
    highlights: ['Brand collab intake', 'Media kit & metrics', 'Direct digital sales'],
    path: '/contact?type=Business+website',
    icon: Sparkles,
    iconBg: 'bg-violet-50 text-violet-700 ring-violet-200/70 group-hover:bg-violet-600 group-hover:text-white',
    pill: 'bg-violet-50/80 text-violet-700 border-violet-200/70',
  },
];

const ONGOING_CARE = [
  {
    title: 'Google SEO, AEO & GEO',
    detail: 'Structured for Google search, AI answer engines & local maps',
    icon: Search,
  },
  {
    title: 'Website Security',
    detail: 'HTTPS, sanitized Express APIs & protected customer data',
    icon: ShieldCheck,
  },
  {
    title: 'Custom Admin Panels',
    detail: 'Edit stock, prices, pages & staff workspaces yourself',
    icon: LayoutDashboard,
  },
  {
    title: '24/7 Maintenance',
    detail: 'Active uptime monitoring, backups & rapid founder support',
    icon: Headset,
  },
];

const TECH_STACK = [
  'Next.js',
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'PostgreSQL',
];

export default function WhatWeBuildSection({ onNavigate }) {
  const prefersReducedMotion = useReducedMotion();

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="relative overflow-hidden border-t border-indigo-100/80 bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFC] to-white py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-[70%] -translate-x-1/2 rounded-full bg-indigo-500/[0.06] blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F46E5] uppercase">
              What We Build
            </p>
            <h2
              className="mt-2.5 text-[clamp(1.6rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1322] sm:whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Built for every stage of{' '}
              <span className="text-[#4F46E5]">your growth.</span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.6] text-slate-600 lg:max-w-none">
              Four focused build tracks engineered on our full-stack Next.js,
              MERN, MySQL &amp; PostgreSQL architecture.
            </p>
          </div>

          <a
            href="/services"
            onClick={(e) => handleNav(e, '/services')}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-indigo-200/80 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0A1322] shadow-[0_8px_20px_-8px_rgba(79,70,229,0.18)] transition-all duration-150 hover:border-[#4F46E5] hover:text-[#4F46E5] lg:self-auto"
          >
            <span>Explore full services</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* 4 Core Tracks */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BUILD_TRACKS.map((track, idx) => {
            const Icon = track.icon;
            return (
              <motion.a
                key={track.num}
                href={track.path}
                onClick={(e) => handleNav(e, track.path)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-100/90 bg-white shadow-[0_14px_34px_-12px_rgba(79,70,229,0.14),0_4px_12px_-4px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/90 hover:shadow-[0_22px_46px_-12px_rgba(79,70,229,0.24)]"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ring-inset transition-colors duration-200 ${track.iconBg}`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${track.pill}`}
                    >
                      {track.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#0A1322]">
                    {track.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-600">
                    {track.desc}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {track.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[12.5px] font-medium text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 stroke-[2.5]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recessed Card Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-6 py-3">
                  <span className="font-mono text-[11px] font-medium text-slate-400">
                    TRACK {track.num}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#4F46E5]">
                    <span>View details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Obsidian Security, Ongoing Care & Core Stack Bar */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1322] p-6 text-white shadow-[0_20px_50px_-15px_rgba(10,19,34,0.35)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#818CF8] uppercase">
              <Layers className="h-3.5 w-3.5" />
              <span>Security &amp; Ongoing Care</span>
            </div>
            <span className="text-[12px] font-medium text-slate-400">
              Built into every launch &amp; care plan
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ONGOING_CARE.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#818CF8]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[12.5px] leading-snug text-slate-400">
                      {item.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Core Production Stack Strip */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-300">
              <Database className="h-4 w-4 text-emerald-400" />
              <span>Production Stack: MERN Full-Stack + Next.js + SQL</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-semibold text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
