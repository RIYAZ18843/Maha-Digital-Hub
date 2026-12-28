import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import socialMediaImg from '../assets/carousel/social-media.jpg';

const JOB_OPENINGS = [
  {
    title: 'Website Design & Development Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Learn and build modern, mobile-responsive websites and e-commerce storefronts with React, Tailwind CSS, and clean UI/UX principles. You will assist our web team with real client landing pages, speed optimization, and live launches.',
  },
  {
    title: 'Meta & Google Ads Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Gain hands-on experience setting up Facebook, Instagram, and Google Search ad campaigns. You will help research keywords, test ad creatives, monitor daily budgets, and track lead conversions for Maha Digital Hub clients.',
  },
  {
    title: 'Social Media & Reels Video Editing Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Work with our creative team on monthly content calendars, 20-post brand grids, AI-assisted videos, and short-form Instagram Reels editing. Ideal for creative learners passionate about visual storytelling and social growth.',
  },
  {
    title: 'SEO & Google My Business Intern',
    location: 'Hyderabad',
    type: 'Internship',
    description:
      'Assist with on-page SEO audits, local keyword research, and Google My Business profile optimization to help local businesses rank higher on Google Search and Maps.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function CareersPage() {
  const [applyingRole, setApplyingRole] = useState(null);
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const openApplyModal = (roleTitle) => {
    setApplyingRole(roleTitle);
    setSubmitted(false);
    setApplicant({ name: '', email: '', phone: '', experience: '' });
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applicant.name.trim() || !applicant.phone.trim()) return;
    setSubmitted(true);
    toast.success(`Application submitted for ${applyingRole}!`);
  };

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      {/* ================================================================
          1. PAGE HEADER
         ================================================================ */}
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

      {/* ================================================================
          2. INTRO SPLIT SECTION
         ================================================================ */}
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
                src={socialMediaImg}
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
              of a dynamic and forward-thinking group of professionals
              dedicated to pushing boundaries and delivering outstanding
              results. If you&rsquo;re passionate about digital marketing and
              eager to make a significant impact, Maha Digital Hub is the place
              for you!
            </p>

            <p className="mt-4 text-[15px] leading-[1.78] text-[#4B5563]">
              Embark on your career journey with Maha Digital Hub and be part of
              a team that is dedicated to excellence and innovation. Apply today
              and let&rsquo;s achieve great things together!
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          3. OPEN ROLES LIST
         ================================================================ */}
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
                    onClick={() => openApplyModal(job.title)}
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

      {/* ================================================================
          4. APPLY NOW MODAL
         ================================================================ */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setApplyingRole(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setApplyingRole(null)}
              aria-label="Close application modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#0A1322]"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <h3 className="mt-4 text-xl font-bold text-[#0A1322]">
                  Application Received!
                </h3>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Thank you, <strong>{applicant.name}</strong>. Our HR team at{' '}
                  <strong>Maha Digital Hub</strong> will review your profile for{' '}
                  <strong className="text-[#4F46E5]">{applyingRole}</strong> and
                  contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="mt-6 rounded-full bg-[#4F46E5] px-6 py-2.5 text-xs font-bold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase">
                    Apply for Position
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#0A1322]">
                    {applyingRole}
                  </h3>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicant.name}
                    onChange={(e) =>
                      setApplicant({ ...applicant, name: e.target.value })
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={applicant.phone}
                    onChange={(e) =>
                      setApplicant({ ...applicant, phone: e.target.value })
                    }
                    placeholder="e.g. 9573636632"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={applicant.email}
                    onChange={(e) =>
                      setApplicant({ ...applicant, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Years of Experience / Portfolio Link
                  </label>
                  <input
                    type="text"
                    value={applicant.experience}
                    onChange={(e) =>
                      setApplicant({ ...applicant, experience: e.target.value })
                    }
                    placeholder="e.g. 2.5 years in SEO & Performance Ads"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
                >
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
