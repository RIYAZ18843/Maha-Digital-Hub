import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowUpRight,
  Plus,
  Minus,
} from 'lucide-react';
import websiteDesignImg from '../assets/carousel/website-design.jpg';
import facebookAdsImg from '../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../assets/carousel/google-ads.jpg';
import paidAdsImg from '../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../assets/carousel/social-media.jpg';
import gmbProfileImg from '../assets/carousel/gmb-profile.jpg';
import videoEditingImg from '../assets/carousel/video-editing.jpg';
import CircleGallery from '../components/ui/circle-gallery';

const GALLERY_ITEMS = [
  { title: 'Website Design', img: websiteDesignImg },
  { title: 'Facebook Ads', img: facebookAdsImg },
  { title: 'Google Ads', img: googleAdsImg },
  { title: 'Paid Ads', img: paidAdsImg },
  { title: 'Social Media', img: socialMediaImg },
  { title: 'GMB Profile', img: gmbProfileImg },
  { title: 'Video Editing', img: videoEditingImg },
];
import ajayImg from '../assets/AJAY.png';
import mahaLakshmiImg from '../assets/team/maha-lakshmi.jpg';
import habeebImg from '../assets/HABEEB.png';
import suryaImg from '../assets/SURYA.png';

const TEAM_MEMBERS = [
  { name: 'Ajay', role: 'Social Media Marketing Expert', img: ajayImg },
  { name: 'Maha Lakshmi', role: 'Meta & Google Ads Strategist CEO', img: mahaLakshmiImg },
  { name: 'Habeeb', role: 'Digital Marketing & SEO', img: habeebImg },
  { name: 'Surya', role: 'AI Creation & Video Editor', img: suryaImg },
  { name: 'Muzzamill', role: 'Web & Full Stack Developer', img: null },
];

const STACK_GALLERY_ITEMS = [
  ...TEAM_MEMBERS,
  TEAM_MEMBERS[0],
  TEAM_MEMBERS[1],
  TEAM_MEMBERS[2],
];

const HIGHLIGHTS = [
  {
    title: 'Results-Driven Strategies',
    desc: 'We focus on conversions, not just clicks.',
  },
  {
    title: 'Industry Experts',
    desc: 'A team of SEO, PPC, and social media specialists.',
  },
  {
    title: 'Custom Strategies',
    desc: 'Tailored solutions to fit your business needs.',
  },
  {
    title: 'Latest Marketing Trends',
    desc: 'Stay ahead of competitors with our expertise.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function AboutPage({ onNavigate }) {
  const [openAccordion, setOpenAccordion] = useState('mission');

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      {/* ================================================================
          1. ABOUT US HERO SPLIT SECTION
         ================================================================ */}
      <section className="relative py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-9">
          {/* Left Copy */}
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
              dedicated to accelerating business growth through innovative
              online strategies. We specialize in SEO, Meta &amp; Google Ads,
              social media management, branding, and custom web solutions.
            </p>

            <p className="mt-3.5 text-[15px] leading-[1.75] text-[#4B5563]">
              With a passionate team of digital experts, we craft
              result-oriented strategies tailored to each client&rsquo;s
              industry and goals. From startups to established brands, our
              mission is to deliver measurable success through smart, scalable,
              and data-driven digital marketing.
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

          {/* Right Draggable Circle Gallery */}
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

      {/* ================================================================
          2. WIDE BANNER + OVERLAPPING "OUR STORY" & "MISSION / VISION"
         ================================================================ */}
      <section className="relative pb-14 sm:pb-16 lg:pb-24">
        {/* Wide Studio Banner */}
        <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:h-80">
          <img
            src={videoEditingImg}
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

        {/* Overlapping Story Card + Mission / Vision Accordion */}
        <div className="relative z-10 mx-auto -mt-12 max-w-[1440px] px-4 sm:-mt-16 sm:px-6 lg:px-9">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Overlapping Story Card */}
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
                Maha Digital Hub was born out of a passion for helping
                businesses succeed in the rapidly evolving digital world. We saw
                the gap between ambitious local brands and high-performing
                online experiences waiting to be unlocked. From custom websites
                and Google My Business growth to high-converting Reels and paid
                ads, we&rsquo;ve built an agency focused on measurable ROI and
                lasting partnerships.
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

            {/* Right Mission & Vision Accordion */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-4 pt-2 lg:col-span-6 lg:pt-20"
            >
              {/* Our Mission */}
              <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs transition-colors hover:border-indigo-200">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === 'mission' ? '' : 'mission'
                    )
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

              {/* Our Vision */}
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
                    for businesses of all sizes — combining clean web
                    engineering, creative video storytelling, and precision
                    performance marketing.
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. FOUNDER & CEO SPOTLIGHT SECTION
         ================================================================ */}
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
              marketing direction. Specializing in Meta &amp; Google Ads,
              brand positioning, and ROI-focused digital campaigns, she ensures
              every client receives measurable results and dedicated executive
              guidance.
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
                src={mahaLakshmiImg}
                alt="Maha Lakshmi — Founder & CEO of Maha Digital Hub"
                className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          4. OUR TEAM & CULTURE SECTION
         ================================================================ */}
      <section className="relative border-t border-slate-200/70 bg-[#F8FAFF] py-14 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-14 px-4 sm:space-y-16 sm:px-6 lg:px-9">
          {/* 5-Member Team Cards Grid */}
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

            {/* Team Culture & Commitment Copy */}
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
    </div>
  );
}
