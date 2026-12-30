import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { JOB_OPENINGS } from '../../data';

export default function OpenRolesSection({ onApply }) {
  return (
    <section className="pt-4 pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <div className="divide-y divide-indigo-100 rounded-3xl border border-indigo-100 bg-white shadow-lg shadow-indigo-950/5">
          {JOB_OPENINGS.map((job, idx) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex flex-col justify-between gap-6 p-6 transition-colors hover:bg-[#F8FAFF] sm:p-8 lg:flex-row lg:items-center"
            >
              <div className="max-w-3xl">
                <h3
                  className="text-xl font-bold text-[#0A1322] sm:text-2xl"
                  style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                >
                  {job.title}
                </h3>

                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[13px] font-semibold text-[#4F46E5]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    <span>{job.type}</span>
                  </span>
                </div>

                <p className="mt-3.5 text-[14.5px] leading-[1.75] text-[#4B5563]">
                  {job.description}
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onApply(job.title)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-transform hover:scale-[1.03]"
                >
                  <span>Apply Now</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
