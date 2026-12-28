import { motion, useReducedMotion } from 'framer-motion';
import { Palette, KeyRound, Layers, CloudCog, Check, X } from 'lucide-react';

const REASONS = [
  {
    num: '01',
    tag: 'Custom Positioning',
    title: 'Designed around your brand, not a theme’s demo content.',
    detail:
      'Every layout, section, and CTA is structured around your real offer and buyers.',
    icon: Palette,
  },
  {
    num: '02',
    tag: 'Full Sovereignty',
    title: 'You own the code, domain, and content.',
    detail:
      'Clean Git repository, DNS, and hosting credentials handed directly to you.',
    icon: KeyRound,
  },
  {
    num: '03',
    tag: 'Future-Proof Stack',
    title: 'Built to grow — add pages, features, or languages later.',
    detail:
      'Modular React & Next.js components scale cleanly without tearing down and rebuilding.',
    icon: Layers,
  },
  {
    num: '04',
    tag: 'Self-Serve Handover',
    title: 'Easy to edit yourself — I hand over a CMS and a walkthrough.',
    detail:
      'Update pricing, copy, and offers anytime backed by a recorded Loom guide.',
    icon: CloudCog,
  },
];

export default function WhyCustomCode() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-custom"
      className="relative overflow-hidden border-t border-indigo-200/60 bg-gradient-to-br from-[#EEF2FF] via-[#F5F7FF] to-[#E6ECFF] py-20 lg:py-24"
    >
      {/* Subtle Theme Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,70,229,0.10),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(30,94,255,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative + Custom vs Template Snapshot */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F46E5] uppercase">
              Why Custom Code
            </p>

            <h2
              className="mt-2.5 text-[clamp(1.9rem,3.3vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1322]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Not a template. Not a theme.{' '}
              <span className="text-[#4F46E5]">Yours.</span>
            </h2>

            <p className="mt-4 text-[15.5px] leading-[1.7] text-slate-600 sm:text-[16.5px]">
              Template sites look fine until you need something they
              can&rsquo;t do. I build around your business &mdash; your
              services, your booking flow, your brand &mdash; so the site works
              the way you do.
            </p>

            {/* Elevated Contrast Box with Theme Shadow */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-indigo-100/90 bg-white shadow-[0_12px_32px_-12px_rgba(79,70,229,0.16),0_4px_10px_-4px_rgba(15,23,42,0.05)]">
              <div className="grid grid-cols-1 divide-y divide-slate-200/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="bg-slate-50/70 p-4">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-500">
                    <X className="h-3.5 w-3.5 text-rose-500" />
                    <span>Theme Builders</span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
                    Heavy plugins, rigid layouts &amp; ongoing platform lock-in.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-indigo-50/50 to-white p-4">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#4F46E5]">
                    <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[2.5]" />
                    <span>Maha Digital Hub Custom</span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-700">
                    99+ speed, bespoke UX &amp; 100% source code ownership.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 2x2 Architectural Cards with Theme Tint & Layered Shadows */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.num}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-100/90 bg-white p-6 shadow-[0_14px_34px_-12px_rgba(79,70,229,0.16),0_4px_12px_-4px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300/90 hover:shadow-[0_22px_48px_-12px_rgba(79,70,229,0.28),0_8px_18px_-6px_rgba(15,23,42,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/70 bg-indigo-50/80 text-[#4F46E5] shadow-2xs transition-colors duration-200 group-hover:border-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white">
                        <Icon className="h-[18px] w-[18px] stroke-[1.85]" />
                      </div>
                      <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#4338CA]">
                        {reason.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-[#0A1322]">
                      {reason.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-600">
                      {reason.detail}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-indigo-100/80 pt-3 text-[11px] font-medium text-slate-400">
                    <span>Standard on every build</span>
                    <span className="font-mono font-semibold text-[#4F46E5]/75">
                      {reason.num}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
