import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { ABOUT_MEDIA, fadeUp } from '../../data';

export default function StoryMissionVisionSection({ onNavigate }) {
  const [openAccordion, setOpenAccordion] = useState('mission');

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="relative pb-14 sm:pb-16 lg:pb-24">
      <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:h-80">
        <img
          src={ABOUT_MEDIA.videoEditingImg}
          alt="Maha Digital Hub Studio"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1322]/85 via-[#1E293B]/65 to-[#4F46E5]/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#A5B4FC] uppercase">
            Creative Studio &amp; Growth Lab
          </span>
          <h2
            className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Maha Digital Hub
          </h2>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-12 max-w-[1440px] px-4 sm:-mt-16 sm:px-6 lg:px-9">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-3xl border border-indigo-200/80 bg-white p-6 shadow-xl shadow-indigo-950/10 sm:p-8 lg:col-span-6"
          >
            <h3
              className="text-2xl font-extrabold text-[#0A1322]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Our Story
            </h3>
            <p className="mt-3.5 text-[15px] leading-[1.75] text-[#4B5563]">
              Maha Digital Hub was born out of a passion for helping businesses
              succeed in the rapidly evolving digital world. We saw the gap
              between ambitious local brands and high-performing online
              experiences waiting to be unlocked. From custom websites and
              Google My Business growth to high-converting Reels and paid ads,
              we&rsquo;ve built an agency focused on measurable ROI and lasting
              partnerships.
            </p>

            <a
              href="/services"
              onClick={(e) => handleNav(e, '/services')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-3 text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-4 pt-2 lg:col-span-6 lg:pt-20"
          >
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition-colors hover:border-indigo-200">
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'mission' ? '' : 'mission')
                }
                className="flex w-full items-center justify-between py-1 text-left text-lg font-bold text-[#0A1322]"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                <span>Our Mission</span>
                {openAccordion === 'mission' ? (
                  <Minus className="h-5 w-5 shrink-0 text-[#4F46E5]" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-[#4F46E5]" />
                )}
              </button>
              {openAccordion === 'mission' && (
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#4B5563]">
                  At Maha Digital Hub, our mission is to fuel business growth
                  through innovative and result-driven digital marketing
                  solutions. We help clients reach their full potential with
                  customized strategies that elevate online presence, build
                  brand loyalty, and generate sustainable leads.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition-colors hover:border-indigo-200">
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'vision' ? '' : 'vision')
                }
                className="flex w-full items-center justify-between py-1 text-left text-lg font-bold text-[#0A1322]"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                <span>Our Vision</span>
                {openAccordion === 'vision' ? (
                  <Minus className="h-5 w-5 shrink-0 text-[#4F46E5]" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-[#4F46E5]" />
                )}
              </button>
              {openAccordion === 'vision' && (
                <p className="mt-2.5 text-[14.5px] leading-[1.75] text-[#4B5563]">
                  To be Hyderabad&rsquo;s most trusted digital growth partner
                  for businesses of all sizes — combining clean web engineering,
                  creative video storytelling, and precision performance
                  marketing.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
