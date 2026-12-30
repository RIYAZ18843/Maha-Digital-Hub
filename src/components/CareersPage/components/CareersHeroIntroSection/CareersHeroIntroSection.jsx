import { motion } from 'framer-motion';
import { CAREERS_MEDIA, fadeUp } from '../../data';

export default function CareersHeroIntroSection() {
  return (
    <>
      <section className="pt-12 pb-6 sm:pt-14 sm:pb-8">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          <h1
            className="text-3xl font-extrabold tracking-[-0.025em] text-[#0A1322] sm:text-5xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Digital Marketing &amp; Web{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#4F46E5] bg-clip-text text-transparent">
              Internships
            </span>
          </h1>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:px-9 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2.5 shadow-lg shadow-indigo-950/5">
              <img
                src={CAREERS_MEDIA.socialMediaImg}
                alt="Maha Digital Hub Creative & Marketing Team"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-6"
          >
            <h2
              className="text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0A1322] sm:text-[32px]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Join the Maha Digital Hub Team: Your Next Career Adventure Awaits!
            </h2>

            <p className="mt-4 text-[15px] leading-[1.78] text-[#4B5563]">
              At <strong className="text-[#0A1322]">Maha Digital Hub</strong>,
              we are committed to driving innovation and achieving excellence in
              the digital marketing world. Joining our team means becoming part
              of a dynamic and forward-thinking group of professionals dedicated
              to pushing boundaries and delivering outstanding results. If
              you&rsquo;re passionate about digital marketing and eager to make
              a significant impact, Maha Digital Hub is the place for you!
            </p>

            <p className="mt-4 text-[15px] leading-[1.78] text-[#4B5563]">
              Embark on your career journey with Maha Digital Hub and be part of
              a team that is dedicated to excellence and innovation. Apply today
              and let&rsquo;s achieve great things together!
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
