import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

const TERMS = [
  'Fixed price before we start.',
  'Clickable prototype before production code.',
  '50% deposit, 50% on launch.',
  '14-day bug warranty.',
  '100% code ownership on final payment.',
  'Replies within 1 business day.',
  'NDA available.',
  'Two revision rounds per stage.',
];

export default function WorkingTerms() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="working-terms"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F46E5] uppercase">
              Working Terms
            </p>

            <h2
              className="mt-2.5 text-[clamp(1.85rem,3.3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1322]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              What you can expect.
            </h2>
          </div>

          <p className="text-[14px] font-medium text-slate-500">
            Clear terms in writing before any milestone starts
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map((term, idx) => (
            <motion.div
              key={term}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: prefersReducedMotion ? 0 : idx * 0.035,
              }}
              className="flex items-start gap-3.5 rounded-2xl border border-indigo-100/90 bg-white p-5 shadow-[0_8px_22px_-12px_rgba(79,70,229,0.14)]"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4F46E5]/10 text-[#4F46E5]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span className="text-[14.5px] font-semibold leading-snug text-[#0A1322]">
                {term}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
