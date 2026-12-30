import { motion } from 'framer-motion';
import { TEAM_MEMBERS, fadeUp } from '../../data';

export default function TeamCultureSection() {
  return (
    <section className="relative border-t border-slate-200/70 bg-[#F8FAFF] py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-9">
        <div className="pt-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="text-center"
          >
            <h3
              className="text-2xl font-extrabold text-[#0A1322] sm:text-3xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Our Team
            </h3>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2.5 shadow-lg shadow-indigo-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300"
              >
                <div className="overflow-hidden rounded-2xl bg-slate-100">
                  {member.img ? (
                    <img
                      src={member.img}
                      alt={`${member.name} — ${member.role}`}
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="aspect-[3/4] w-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#312E81]" />
                  )}
                </div>
                <div className="px-2 pt-3.5 pb-2 text-center">
                  <h4
                    className="text-[15.5px] font-bold tracking-tight text-[#0A1322] uppercase"
                    style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                  >
                    {member.name}
                  </h4>
                  <p className="mt-1 text-[12.5px] font-medium text-[#4F46E5]">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-10 rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg shadow-indigo-950/5 sm:p-10"
          >
            <div className="mx-auto max-w-4xl space-y-4 text-center text-[15.5px] leading-[1.8] text-[#4B5563]">
              <p>
                At <strong className="text-[#0A1322]">Maha Digital Hub</strong>,
                we take great pleasure in creating an environment at work where
                everyone feels appreciated and has the ability to make a
                difference. We are more than just a team&mdash;we are a family
                dedicated to achieving success together. Whether we are
                brainstorming creative ideas, executing complex strategies, or
                celebrating our wins, we work with a shared purpose: to deliver
                exceptional results that exceed expectations.
              </p>
              <p>
                At the heart of{' '}
                <strong className="text-[#0A1322]">Maha Digital Hub</strong> is
                our unwavering commitment to collaboration and innovation. We
                believe in fostering lasting partnerships built on trust,
                transparency, and mutual growth. Our clients&rsquo; success is
                our top priority, and we work tirelessly to ensure their goals
                are met with creativity, precision, and dedication.
              </p>
              <p>
                When you partner with{' '}
                <strong className="text-[#0A1322]">Maha Digital Hub</strong>,
                you&rsquo;re not just getting a service provider; you&rsquo;re
                gaining a team of passionate professionals who are committed to
                driving your success.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
