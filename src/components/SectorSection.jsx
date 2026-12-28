import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Utensils,
  Scissors,
  Stethoscope,
  HeartPulse,
  Building2,
  Dumbbell,
  Coffee,
  Hammer,
  Sofa,
  GraduationCap,
  BookOpen,
  Plane,
  Cake,
  Scale,
  Landmark,
  Sparkles,
  UserCheck,
  ShoppingBag,
} from 'lucide-react';

const SECTORS = [
  {
    name: 'Restaurant Websites',
    tag: 'Hospitality',
    timeline: '7 Days',
    focus:
      'Digital menu, instant table reservations, location hours & direct WhatsApp ordering with zero aggregator commission.',
    flows: [
      'Interactive QR & mobile menu',
      '1-tap table reservation & hours',
      'Direct pickup & WhatsApp ordering',
    ],
    icon: Utensils,
  },
  {
    name: 'Salon Websites',
    tag: 'Beauty & Grooming',
    timeline: '7 Days',
    focus:
      'Curated service rate card, stylist portfolio showcase & instant appointment slot confirmation.',
    flows: [
      'Service catalog & duration pricing',
      'Stylist & transformation gallery',
      'Instant WhatsApp / calendar booking',
    ],
    icon: Scissors,
  },
  {
    name: 'Dental Websites',
    tag: 'Healthcare',
    timeline: '8 Days',
    focus:
      'Clear treatment explainers, doctor credibility profiles & frictionless 1-tap patient intake.',
    flows: [
      'Before/after & treatment guides',
      'Doctor bio & patient reviews',
      '1-tap appointment request flow',
    ],
    icon: Stethoscope,
  },
  {
    name: 'Clinic Websites',
    tag: 'Medical',
    timeline: '8 Days',
    focus:
      'Consultation slot selector, specialty landing pages & automated patient enquiry routing.',
    flows: [
      'Specialty & doctor directory',
      'Slot picker with WhatsApp alert',
      'Google Maps & verified hours',
    ],
    icon: HeartPulse,
  },
  {
    name: 'Real Estate Websites',
    tag: 'Property',
    timeline: '10 Days',
    focus:
      'High-resolution project galleries, gated floorplan downloads & qualified buyer lead capture.',
    flows: [
      'Property showcase & virtual gallery',
      'Floorplan & brochure lead gate',
      'Qualified buyer callback routing',
    ],
    icon: Building2,
  },
  {
    name: 'Gym Websites',
    tag: 'Fitness',
    timeline: '7 Days',
    focus:
      'Transparent membership tiers, live class schedules & frictionless free-trial pass signups.',
    flows: [
      'Membership plan comparison',
      'Weekly trainer & class timetable',
      '1-tap free trial pass intake',
    ],
    icon: Dumbbell,
  },
  {
    name: 'Cafe Websites',
    tag: 'Food & Beverage',
    timeline: '6 Days',
    focus:
      'Live morning menu, mobile store hours & fast order-ahead counter pickup.',
    flows: [
      'Seasonal drinks & bakery menu',
      'Order-ahead counter pickup flow',
      'Instagram feed & location map',
    ],
    icon: Coffee,
  },
  {
    name: 'Construction Websites',
    tag: 'Engineering',
    timeline: '9 Days',
    focus:
      'Completed project portfolio, safety & compliance credentials & scoped quote intake.',
    flows: [
      'Completed site & build portfolio',
      'Certifications & client trust bar',
      'Project scope & quote request form',
    ],
    icon: Hammer,
  },
  {
    name: 'Interior Designers',
    tag: 'Architecture',
    timeline: '9 Days',
    focus:
      'Editorial room lookbooks, before/after transformations & consultation booking.',
    flows: [
      'Room-by-room editorial gallery',
      'Before & after project stories',
      'Budget-qualified consult intake',
    ],
    icon: Sofa,
  },
  {
    name: 'Schools',
    tag: 'Education',
    timeline: '10 Days',
    focus:
      'Structured admissions funnel, campus overview, academic calendar & parent enquiries.',
    flows: [
      'Admissions inquiry & prospectus',
      'Campus life & safety highlights',
      'Parent tour scheduling flow',
    ],
    icon: GraduationCap,
  },
  {
    name: 'Colleges',
    tag: 'Higher Ed',
    timeline: '10 Days',
    focus:
      'Searchable course directory, placement track record & fast applicant lead routing.',
    flows: [
      'Department & course explorer',
      'Placement & recruiter proof strip',
      'Direct admissions counselor routing',
    ],
    icon: BookOpen,
  },
  {
    name: 'Travel Agencies',
    tag: 'Tourism',
    timeline: '8 Days',
    focus:
      'Curated itinerary cards, seasonal package pricing & instant trip quote enquiries.',
    flows: [
      'Day-by-day itinerary showcase',
      'Seasonal group & custom packages',
      'Instant WhatsApp trip builder',
    ],
    icon: Plane,
  },
  {
    name: 'Home Bakers',
    tag: 'Artisan Food',
    timeline: '6 Days',
    focus:
      'Custom cake catalog, celebration pre-order calendar & direct UPI / WhatsApp checkout.',
    flows: [
      'Custom flavor & tier showcase',
      'Pre-order date & pickup slots',
      'Instant UPI & WhatsApp confirmation',
    ],
    icon: Cake,
  },
  {
    name: 'Law Firms',
    tag: 'Legal',
    timeline: '8 Days',
    focus:
      'Practice area authority pages, partner profiles & confidential consultation booking.',
    flows: [
      'Practice area expertise pages',
      'Partner & bar credential bios',
      'Confidential consult intake form',
    ],
    icon: Scale,
  },
  {
    name: 'Finance Companies',
    tag: 'Advisory',
    timeline: '9 Days',
    focus:
      'Trust-first compliance pages, interactive service breakdowns & advisor scheduling.',
    flows: [
      'Structured advisory service matrix',
      'Regulatory & security trust signals',
      'Direct advisor calendar booking',
    ],
    icon: Landmark,
  },
  {
    name: 'Influencer Portfolios',
    tag: 'Creators',
    timeline: '6 Days',
    focus:
      'Editorial media kit, live reach & engagement metrics, brand deal booking form & digital product checkout.',
    flows: [
      'Media kit & audience analytics showcase',
      'Brand collab brief & sponsorship booking',
      'Live Instagram feed & digital store links',
    ],
    icon: Sparkles,
  },
  {
    name: 'Personal Portfolios',
    tag: 'Founders & Talent',
    timeline: '6 Days',
    focus:
      'High-authority personal brand site with selected case studies, press highlights & direct calendar booking.',
    flows: [
      'Selected projects & impact timeline',
      'Speaking, press & testimonial strip',
      'Direct discovery call scheduler',
    ],
    icon: UserCheck,
  },
  {
    name: 'E-Commerce Stores',
    tag: 'D2C Retail',
    timeline: '10 Days',
    focus:
      'Bespoke online storefront with live stock & variants, Razorpay/UPI & COD checkout, order tracking & admin panel.',
    flows: [
      'Live stock, catalog & variant cart',
      'Razorpay, UPI & COD trusted checkout',
      'Order tracking & admin inventory panel',
    ],
    icon: ShoppingBag,
  },
];

export default function SectorSection({ onNavigate }) {
  const [selectedSector, setSelectedSector] = useState(SECTORS[0].name);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isAutoPaused || prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setSelectedSector((prev) => {
        const currentIndex = SECTORS.findIndex((s) => s.name === prev);
        const nextIndex = (currentIndex + 1) % SECTORS.length;
        return SECTORS[nextIndex].name;
      });
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isAutoPaused, prefersReducedMotion]);

  const activeSector =
    SECTORS.find((s) => s.name === selectedSector) || SECTORS[0];
  const ActiveIcon = activeSector.icon;

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section
      onMouseEnter={() => setIsAutoPaused(true)}
      onMouseLeave={() => setIsAutoPaused(false)}
      className="relative overflow-hidden border-t border-slate-800/80 bg-[#0A1322] py-20 text-white lg:py-24"
    >
      {/* Animated Ambient Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.8, 1, 0.8], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,70,229,0.18),transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#818CF8] uppercase">
              Industry Specific
            </p>

            <h2
              className="mt-2.5 text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Built Specifically{' '}
              <span className="text-[#818CF8]">For Your Sector.</span>
            </h2>

            <p className="mt-2.5 text-[15px] leading-[1.6] text-slate-400 sm:text-[16px]">
              Select your industry to inspect the exact conversion flows,
              booking structure, and deliverables we ship out of the box.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{SECTORS.length} industry playbooks ready to deploy</span>
          </div>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Animated Selectable Sector Grid */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:col-span-7">
            {SECTORS.map((sector, idx) => {
              const Icon = sector.icon;
              const isSelected = activeSector.name === sector.name;

              return (
                <motion.button
                  key={sector.name}
                  type="button"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.3,
                    delay: prefersReducedMotion ? 0 : idx * 0.025,
                    ease: 'easeOut',
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  onClick={() => {
                    setSelectedSector(sector.name);
                    setIsAutoPaused(true);
                  }}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#6366F1] text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="sector-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#4F46E5] shadow-[0_8px_24px_-6px_rgba(79,70,229,0.55)]"
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-white/[0.05] text-slate-400 group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 stroke-[1.8]" />
                  </div>
                  <span className="relative z-10 truncate text-[13px] font-medium">
                    {sector.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Live Sector Blueprint Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.name}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:p-7"
              >
                {/* Auto-Cycle Hairline Progress Indicator */}
                {!isAutoPaused && !prefersReducedMotion && (
                  <motion.div
                    key={`progress-${activeSector.name}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 4, ease: 'linear' }}
                    style={{ originX: 0 }}
                    className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-[#4F46E5] via-[#818CF8] to-emerald-400"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-300">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    <span>{activeSector.tag} Playbook</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Launch in {activeSector.timeline}</span>
                  </span>
                </div>

                <h3 className="mt-5 text-[22px] font-bold tracking-[-0.02em] text-white">
                  {activeSector.name}
                </h3>

                <p className="mt-2 text-[14px] leading-[1.65] text-slate-300">
                  {activeSector.focus}
                </p>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                    Included Conversion Flows
                  </p>
                  {activeSector.flows.map((flow, flowIdx) => (
                    <motion.div
                      key={flow}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: -8 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: prefersReducedMotion ? 0 : 0.06 + flowIdx * 0.06,
                        ease: 'easeOut',
                      }}
                      className="flex items-center gap-2.5 text-[13.5px] font-medium text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{flow}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="text-[11px] text-slate-400">
                      Ownership &amp; Hosting
                    </div>
                    <div className="text-[13px] font-semibold text-white">
                      100% Yours · 0% Commission
                    </div>
                  </div>

                  <motion.a
                    href="/contact?type=Business+website"
                    onClick={(e) => handleNav(e, '/contact?type=Business+website')}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0A1322] transition-colors hover:bg-indigo-50"
                  >
                    <span>Build for this sector</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </motion.a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
