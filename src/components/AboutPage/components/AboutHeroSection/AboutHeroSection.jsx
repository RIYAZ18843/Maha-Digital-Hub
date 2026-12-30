import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import CircleGallery from '../../../ui/circle-gallery';
import { HIGHLIGHTS, STACK_GALLERY_ITEMS, fadeUp } from '../../data';

export default function AboutHeroSection() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-9">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-6"
        >
          <h2
            className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0A1322] sm:text-[42px]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Your{' '}
            <span className="inline-block rounded-xl bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-3 py-0.5 text-white shadow-sm">
              Growth
            </span>{' '}
            Partners in
            <span className="block">Digital Success</span>
          </h2>

          <p className="mt-4 text-[15.5px] font-semibold text-[#0A1322]">
            Best Digital Marketing Agency in Hyderabad
          </p>

          <p className="mt-3.5 text-[15px] leading-[1.75] text-[#4B5563]">
            Based in the dynamic city of Hyderabad,{' '}
            <strong className="text-[#0A1322]">Maha Digital Hub</strong> is
            dedicated to accelerating business growth through innovative online
            strategies. We specialize in SEO, Meta &amp; Google Ads, social
            media management, branding, and custom web solutions.
          </p>

          <p className="mt-3.5 text-[15px] leading-[1.75] text-[#4B5563]">
            With a passionate team of digital experts, we craft result-oriented
            strategies tailored to each client&rsquo;s industry and goals. From
            startups to established brands, our mission is to deliver measurable
            success through smart, scalable, and data-driven digital marketing.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-1">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-indigo-100 bg-white px-4 py-3 text-[14px] text-[#334155] shadow-2xs transition-all duration-200 hover:border-indigo-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                <span>
                  <strong className="text-[#0A1322]">{item.title}</strong>{' '}
                  &ndash; {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative lg:col-span-6"
        >
          <CircleGallery items={STACK_GALLERY_ITEMS} />
        </motion.div>
      </div>
    </section>
  );
}
