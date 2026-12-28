import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  PhoneCall,
  FileCheck2,
  Code2,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  RotateCw,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    timing: 'Day 1',
    title: 'Free 30-min call',
    description:
      'We talk about your goals, audience, and must-haves. You leave with a clear recommendation, even if we don’t work together.',
    output: 'Clear roadmap & scope recommendation',
    backPoints: [
      'Live UX & funnel audit',
      'Timeline & budget clarity',
      'Zero-pressure next steps',
    ],
    icon: PhoneCall,
  },
  {
    num: '02',
    timing: 'Day 2–3',
    title: 'Proposal & prototype',
    description:
      'You get a fixed price, a sitemap, and a clickable preview before production code.',
    output: 'Written fixed quote & Figma preview',
    backPoints: [
      'Written fixed-price quote',
      'Full page & flow sitemap',
      'Clickable Figma prototype',
    ],
    icon: FileCheck2,
  },
  {
    num: '03',
    timing: 'Day 4–8',
    title: 'Design & build',
    description: 'Weekly Loom updates and a staging link. No black box.',
    output: 'Live staging URL & Loom walkthroughs',
    backPoints: [
      'Clean React & Next.js build',
      'Weekly Loom video progress',
      'Private staging test URL',
    ],
    icon: Code2,
  },
  {
    num: '04',
    timing: 'Day 9–10',
    title: 'Launch',
    description: 'Testing, SEO basics, analytics, and a handover walkthrough.',
    output: 'Live production domain & 100% Git repo',
    backPoints: [
      'Custom domain + SSL setup',
      'Technical SEO & schema QA',
      '100% GitHub repo handover',
    ],
    icon: Rocket,
  },
  {
    num: '05',
    timing: 'Post-Launch',
    title: 'Support',
    description: '14-day bug warranty, plus an optional care plan.',
    output: 'Direct WhatsApp warranty & optional care',
    backPoints: [
      '14-day bug fix warranty',
      'Recorded CMS guide included',
      'Direct founder WhatsApp line',
    ],
    icon: ShieldCheck,
  },
];

export default function HowItWorks({ onNavigate }) {
  const [activeStep, setActiveStep] = useState(0);
  const [flippedMap, setFlippedMap] = useState({});
  const prefersReducedMotion = useReducedMotion();

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const toggleFlip = (idx) => {
    setActiveStep(idx);
    setFlippedMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const progressWidth = `${(activeStep / (STEPS.length - 1)) * 100}%`;

  return (
    <section
      id="process"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F46E5] uppercase">
              How It Works
            </p>

            <h2
              className="mt-2.5 text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1322] sm:whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A simple,{' '}
              <span className="text-[#4F46E5]">fixed-price process.</span>
            </h2>

            <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-600 sm:text-[16px]">
              Five transparent milestones from kickoff call to live handover
              &mdash; hover or click any card to inspect what ships.
            </p>
          </div>

          <a
            href="/process"
            onClick={(e) => handleNav(e, '/process')}
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-indigo-200/80 bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0A1322] shadow-[0_8px_20px_-8px_rgba(79,70,229,0.2)] transition-all duration-150 hover:border-[#4F46E5] hover:text-[#4F46E5] lg:self-auto"
          >
            <span>See the full process</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Dedicated Connected Step Progress Bar */}
        <div className="relative mt-10 hidden px-12 lg:block">
          <div className="relative h-[2px] w-full bg-slate-200">
            <motion.div
              initial={false}
              animate={{ width: progressWidth }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 28 }
              }
              className="h-full bg-gradient-to-r from-[#4F46E5] to-[#1E5EFF]"
            />
          </div>
        </div>

        {/* 5-Column 3D Flip Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === activeStep;
            const isCompleted = idx <= activeStep;
            const isFlipped = Boolean(flippedMap[idx]);

            return (
              <motion.div
                key={step.num}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                }}
                onMouseEnter={() => setActiveStep(idx)}
                className="group h-[300px] sm:h-[310px]"
                style={{ perspective: '1100px' }}
              >
                <button
                  type="button"
                  onClick={() => toggleFlip(idx)}
                  aria-pressed={isFlipped}
                  aria-label={`${step.title} — click to flip card`}
                  className={`relative h-full w-full text-left transition-transform duration-500 [transform-style:preserve-3d] focus:outline-none ${
                    isFlipped
                      ? '[transform:rotateY(180deg)]'
                      : 'group-hover:[transform:rotateY(180deg)]'
                  }`}
                >
                  {/* FRONT FACE */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border bg-white p-5 [backface-visibility:hidden] ${
                      isActive
                        ? 'border-[#4F46E5]/60 shadow-[0_16px_36px_-12px_rgba(79,70,229,0.24),0_4px_12px_-4px_rgba(15,23,42,0.06)]'
                        : 'border-indigo-100/90 shadow-[0_10px_26px_-12px_rgba(79,70,229,0.14),0_3px_10px_-4px_rgba(15,23,42,0.05)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[12px] font-bold transition-colors ${
                            isCompleted
                              ? 'bg-[#4F46E5] text-white shadow-[0_6px_16px_rgba(79,70,229,0.3)]'
                              : 'border border-indigo-100 bg-indigo-50/70 text-[#4F46E5]'
                          }`}
                        >
                          {step.num}
                        </span>

                        <span className="rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#4338CA]">
                          {step.timing}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center gap-2">
                        <Icon className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                        <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#0A1322]">
                          {step.title}
                        </h3>
                      </div>

                      <p className="mt-2.5 text-[13.5px] leading-[1.6] text-slate-600">
                        {step.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-medium text-[#4F46E5]">
                      <span>Inspect deliverables</span>
                      <RotateCw className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* BACK FACE (3D Flipped Theme Card) */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-indigo-400/35 bg-gradient-to-br from-[#0A1322] via-[#1E1B4B] to-[#4F46E5] p-5 text-white shadow-[0_22px_48px_-12px_rgba(79,70,229,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-indigo-200 uppercase">
                          Phase {step.num}
                        </span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                          {step.timing}
                        </span>
                      </div>

                      <h4 className="mt-4 text-[16px] font-bold tracking-tight text-white">
                        {step.title}
                      </h4>

                      <div className="mt-4 space-y-2.5">
                        {step.backPoints.map((point) => (
                          <div
                            key={point}
                            className="flex items-start gap-2 text-[12.5px] font-medium text-indigo-100"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/15 pt-3">
                      <div className="text-[10px] font-semibold tracking-wider text-indigo-200 uppercase">
                        Stage Output
                      </div>
                      <div className="mt-0.5 text-[12px] font-semibold text-white">
                        {step.output}
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
