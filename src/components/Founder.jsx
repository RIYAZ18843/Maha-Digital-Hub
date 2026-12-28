import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import founderPortrait from '../assets/about-maha-portrait.jpg';

export default function Founder({ onNavigate, isAboutPage = false }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section
      id="about"
      className="border-t border-slate-100 bg-[#FAFAF8] py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-[420px] overflow-hidden rounded-3xl border border-[#E6E4DF] bg-white p-3 shadow-lg shadow-slate-900/5 lg:mx-0">
              <div className="overflow-hidden rounded-2xl bg-[#0A1322]">
                <img
                  src={founderPortrait}
                  alt="Maha Digital Hub — Your Digital Growth Partner"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Bio */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              Founder
            </div>

            <h2
              className="text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.12]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              You work directly with me
            </h2>

            <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-[#525866] sm:text-[17.5px]">
              I&rsquo;m Maha Laxmi, a full-stack developer based in
              Hyderabad, India. I build with Next.js, React, TypeScript, and
              Tailwind. I started Maha Digital Hub because good businesses deserve
              better than slow, generic templates. No account managers, no
              handoffs &mdash; just the person doing the work.
            </p>

            {/* Links Row */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-[14.5px] font-semibold">
              <a
                href="mailto:hello@mahadigitalhub.com"
                className="inline-flex items-center gap-2 text-[#5244F2] hover:text-[#4335E0]"
              >
                <Mail className="h-4 w-4" />
                <span>hello@mahadigitalhub.com</span>
              </a>

              <a
                href="/architecture"
                onClick={(e) => handleNav(e, '/architecture')}
                className="text-[#5244F2] underline underline-offset-4 decoration-[#5244F2]/40 hover:decoration-[#5244F2]"
              >
                How I build
              </a>
            </div>

            {isAboutPage ? (
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#4335E0]"
                >
                  <span>Start a project</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/work"
                  onClick={(e) => handleNav(e, '/work')}
                  className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-[14px] font-semibold text-[#0A1322] transition-colors hover:bg-slate-50"
                >
                  See concept work
                </a>
              </div>
            ) : (
              <div className="mt-8">
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#E6E4DF] bg-white px-6 py-3 text-[14px] font-semibold text-[#0A1322] shadow-2xs transition-all duration-150 hover:border-slate-300 hover:bg-slate-50"
                >
                  <span>Read more about me</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
