import { motion } from 'framer-motion';
import { ABOUT_MEDIA, fadeUp } from '../../data';

export default function FounderSpotlightSection() {
  return (
    <section className="relative border-t border-slate-200/70 bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-9">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-7"
        >
          <h2
            className="text-2xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Maha Lakshmi
          </h2>
          <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-[#4B5563]">
            As Founder &amp; CEO of Maha Digital Hub, Maha Lakshmi leads the
            agency&rsquo;s vision, client growth strategy, and performance
            marketing direction. Specializing in Meta &amp; Google Ads, brand
            positioning, and ROI-focused digital campaigns, she ensures every
            client receives measurable results and dedicated executive guidance.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2.5 shadow-xl shadow-indigo-950/10 lg:ml-auto lg:mr-0">
            <img
              src={ABOUT_MEDIA.mahaLakshmiImg}
              alt="Maha Lakshmi — Founder & CEO of Maha Digital Hub"
              className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
