import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Mail } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'How much does a website cost?',
    a: 'Launch websites start at $1,200 (₹99,000), Growth sites at $2,500 (₹2,09,000), E-commerce stores from $3,000 (₹2,50,000), and Startup MVPs from $4,500 (₹3,75,000). Every quote is fixed before we start — and the first 3 founding clients get 25% off.',
  },
  {
    q: 'How long does it take?',
    a: 'Launch sites: 7–10 days. Growth sites: 10–14 days. Startup MVPs and custom stores: 2–4 weeks. The clock starts when I have your deposit and content.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I’m based in Hyderabad (IST, GMT+5:30) and set up to collaborate across US, UK, EU, and Australian timezones with async Loom updates and overlap windows for live calls.',
  },
  {
    q: 'Do I own the website and can I edit it myself?',
    a: 'Yes. On final payment, you receive 100% ownership of the code repository, domain, and deployment access with no lock-in. I also set up an easy-to-edit CMS or admin dashboard with a recorded walkthrough.',
  },
  {
    q: 'What if I don’t like the design direction?',
    a: 'You review a clickable prototype before production code begins, with two revision rounds per stage. If the direction still isn’t right after the first round, you can stop and pay only for completed work.',
  },
  {
    q: 'How do payments and post-launch support work?',
    a: '7–14 day builds use 50% upfront / 50% on launch; 2–4 week MVPs and stores use 33/33/34 milestones via Wise, Stripe, PayPal, or UPI. Every launch includes a 14-day bug warranty, plus optional $99/month care plans.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="border-t border-slate-200/80 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1560px] gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left Sticky Header */}
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F46E5] uppercase">
            FAQ
          </p>

          <h2
            className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0A1322]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Questions business owners ask.
          </h2>

          <p className="mt-3 text-[15px] leading-[1.6] text-slate-600">
            Clear answers on pricing, timelines, ownership, and revisions
            before we even hop on a call.
          </p>

          <a
            href="mailto:hello@mahadigitalhub.com"
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-[13px] font-semibold text-[#0A1322] transition-colors hover:border-[#4F46E5]/40 hover:text-[#4F46E5]"
          >
            <Mail className="h-4 w-4 text-[#4F46E5]" />
            <span>Ask directly: hello@mahadigitalhub.com</span>
          </a>
        </div>

        {/* Right Accordion */}
        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border px-6 py-4 transition-colors duration-150 ${
                  isOpen
                    ? 'border-[#4F46E5]/40 bg-[#F8FAFF]'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-1 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-[16px] font-semibold text-[#0A1322] sm:text-[17px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                        : 'border-slate-200 bg-slate-50 text-[#0A1322]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-10 text-[14.5px] leading-[1.7] text-slate-600 sm:text-[15px]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
