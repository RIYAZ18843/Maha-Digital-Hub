import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Check,
  Search,
  TrendingUp,
  Share2,
  Code2,
  Sparkles,
  MapPin,
  BarChart3,
  Layers,
  Target,
  Zap,
  Compass,
  Rocket,
  GraduationCap,
  HeartPulse,
  Building2,
  Laptop,
  Plus,
  Minus,
  Star,
  Play,
  Phone,
  MessageCircle,
} from 'lucide-react';

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { toast } from 'react-toastify';

import websiteDesignImg from '../assets/carousel/website-design.jpg';
import facebookAdsImg from '../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../assets/carousel/google-ads.jpg';
import paidAdsImg from '../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../assets/carousel/social-media.jpg';
import videoEditingImg from '../assets/carousel/video-editing.jpg';
import mahaLakshmiImg from '../assets/team/maha-lakshmi.jpg';
import mahaLogo from '../assets/maha-logo.svg';

const SERVICES_TABS = [
  {
    id: 'seo',
    num: '01',
    title: 'Search Engine Optimization',
    short: 'Search Engine Optimization',
    icon: Search,
    desc: 'Technical fixes, real-query content and links that hold up — rank for searches that bring customers.',
    bullets: [
      'Technical + on-page audits',
      'Content for real queries',
      'Links that hold up',
    ],
    cta: 'Get an SEO audit',
  },
  {
    id: 'ppc',
    num: '02',
    title: 'Google Ads & PPC',
    short: 'Google Ads & PPC',
    icon: TrendingUp,
    desc: 'High-intent search and display campaigns engineered for lower cost-per-lead and transparent daily ROI.',
    bullets: [
      'Keyword intent & negative lists',
      'Landing page conversion alignment',
      'Call & WhatsApp lead tracking',
    ],
    cta: 'Launch Google Ads',
  },
  {
    id: 'smm',
    num: '03',
    title: 'Social Media Marketing',
    short: 'Social Media Marketing',
    icon: Share2,
    desc: 'Monthly content calendars, 20-post brand grids, AI videos, and short-form Reels that build loyal audiences.',
    bullets: [
      '20 posts + 5 AI videos / month',
      'Direct shoot & Reels editing',
      'Meta Ads (Facebook & Instagram)',
    ],
    cta: 'Grow on Social',
  },
  {
    id: 'web',
    num: '04',
    title: 'Web Design & Development',
    short: 'Web Design & Development',
    icon: Code2,
    desc: 'Fast, mobile-responsive websites and e-commerce stores built with clean modern code and 100% ownership.',
    bullets: [
      'Custom responsive UI/UX',
      'E-Commerce & UPI/Razorpay checkout',
      '99+ Lighthouse speed & SSL',
    ],
    cta: 'Build Your Website',
  },
  {
    id: 'branding',
    num: '05',
    title: 'Branding & Creatives',
    short: 'Branding & Creatives',
    icon: Sparkles,
    desc: 'Distinctive brand identities, logos, ad creatives, and visual systems that make your business unforgettable.',
    bullets: [
      'Logo & brand identity kits',
      'High-CTR ad & reel creatives',
      'Consistent visual guidelines',
    ],
    cta: 'Refresh Your Brand',
  },
  {
    id: 'gmb',
    num: '06',
    title: 'Local SEO & Maps',
    short: 'Local SEO & Maps',
    icon: MapPin,
    desc: 'Complete Google My Business profile optimization to rank in the top local map pack and drive direct calls.',
    bullets: [
      'GMB setup & verification',
      'Local keyword & category tuning',
      'Review & map-pack growth',
    ],
    cta: 'Optimize GMB Profile',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Enhanced ROI',
    desc: 'Achieve the outcomes you set out for and boost your return on spend significantly — in less time.',
    icon: BarChart3,
  },
  {
    num: '02',
    title: 'Industry Experience',
    desc: 'Hands-on expertise across education, healthcare, real estate, D2C, and IT — so the plan is informed, not guessed.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Customized Services',
    desc: 'No one-size-fits-all approach. Every plan is shaped to your business goals, market, and budget.',
    icon: Target,
  },
  {
    num: '04',
    title: 'Agility in Delivery',
    desc: 'Beat the competition with efficient, proactive execution and websites launched in 7–10 days.',
    icon: Zap,
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Audit & Discovery',
    desc: 'We study your site, ads and competitors — and tell you honestly what is winnable.',
    icon: Search,
  },
  {
    num: '02',
    title: 'Strategy & Plan',
    desc: 'Channel mix, budget split, target cost per lead and a 90-day roadmap — approved by you.',
    icon: Compass,
  },
  {
    num: '03',
    title: 'Build & Launch',
    desc: 'Pages, creatives, campaigns and tracking go live together — every rupee attributable.',
    icon: Rocket,
  },
  {
    num: '04',
    title: 'Measure & Scale',
    desc: 'Weekly reports. We cut what is not working and double down on what brings customers.',
    icon: TrendingUp,
  },
];

const INDUSTRIES = [
  {
    title: 'Education',
    desc: 'Schools, colleges, coaching institutes & training academies',
    tags: ['Schools', 'Colleges', 'Academies'],
    icon: GraduationCap,
  },
  {
    title: 'Healthcare',
    desc: 'Clinics, hospitals & wellness — steady patient growth engines',
    tags: ['Clinics', 'Hospitals', 'Wellness'],
    icon: HeartPulse,
  },
  {
    title: 'Real Estate',
    desc: 'Builders & ventures — plot and flat enquiries from Google & Meta',
    tags: ['Builders', 'Ventures', 'Plots & Flats'],
    icon: Building2,
    featured: true,
  },
  {
    title: 'IT & Software',
    desc: 'Training institutes & SaaS — enrollments and product demos',
    tags: ['SaaS', 'Training', 'Demos'],
    icon: Laptop,
  },
];

const CLIENT_ROW_ONE = [
  { initials: 'AD', name: 'Apex Diagnostics', meta: 'Website + Local SEO · Hyderabad', color: 'bg-blue-600' },
  { initials: 'EL', name: 'Éloraine D2C', meta: 'E-Commerce + Meta Ads · Mumbai', color: 'bg-emerald-600' },
  { initials: 'UN', name: 'Urban Nest Realty', meta: 'Lead Funnel + Reels · Hyderabad', color: 'bg-violet-600' },
  { initials: 'VA', name: 'Veda Academy', meta: 'Google Ads + SEO · Bengaluru', color: 'bg-rose-500' },
  { initials: 'GL', name: 'GreenLeaf Organics', meta: 'Shopify + Performance · Pune', color: 'bg-teal-600' },
  { initials: 'PS', name: 'Prathibha Schools', meta: 'Admissions Ads · Hyderabad', color: 'bg-indigo-600' },
  { initials: 'SF', name: 'Surya Foods', meta: 'Web App + Branding · Hyderabad', color: 'bg-amber-500' },
];

const CLIENT_ROW_TWO = [
  { initials: 'MD', name: 'Metro Dental Care', meta: 'GMB + Patient Leads · Hyderabad', color: 'bg-sky-600' },
  { initials: 'SV', name: 'Sri Vasista Edu', meta: 'Meta Ads + Reels · Vijayawada', color: 'bg-pink-600' },
  { initials: 'SH', name: 'Studio Hyderabad', meta: 'Portfolio + SEO · Vidyanagar', color: 'bg-purple-600' },
  { initials: 'GS', name: 'Glow Studio', meta: 'Booking Site + IG Reels · Bengaluru', color: 'bg-lime-600' },
  { initials: 'FC', name: 'FitCore Club', meta: 'Social Media + Ads · Pune', color: 'bg-orange-500' },
  { initials: 'NR', name: 'Noor Roasters', meta: 'E-Commerce Store · Dubai', color: 'bg-cyan-600' },
  { initials: 'AA', name: 'Aarav Advisors', meta: 'LinkedIn + Web · Hyderabad', color: 'bg-emerald-500' },
];

const INITIAL_REVIEWS = [
  {
    name: 'Rajesh Sharma',
    role: 'Director, Apex Diagnostics',
    service: 'Website & Local SEO',
    quote:
      'Maha Digital Hub redesigned our website and optimized our Google Business Profile. Our daily patient calls doubled within the first month.',
    rating: 5,
  },
  {
    name: 'Ananya Reddy',
    role: 'Founder, Éloraine D2C',
    service: 'E-Commerce & Meta Ads',
    quote:
      'Clean code, fast mobile checkout, and Meta Ads that actually convert. The reporting is transparent and the turnaround was super fast.',
    rating: 5,
  },
  {
    name: 'Karthik Varma',
    role: 'Managing Partner, Urban Nest',
    service: 'Reels & Lead Funnel',
    quote:
      'Their reels editing and lead-generation funnels brought consistent site-visit enquiries for our Hyderabad real estate projects.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'Principal, Veda Academy',
    service: 'Google Ads & PPC',
    quote:
      'Every admission season runs smoothly now. Their Google Search campaigns focus on real enrollments, not wasted clicks.',
    rating: 5,
  },
  {
    name: 'Sandeep Kumar',
    role: 'CEO, GreenLeaf Organics',
    service: 'Custom Storefront',
    quote:
      'Switching from a slow template to Maha Digital Hub’s custom storefront boosted our page speed and online orders immediately.',
    rating: 5,
  },
  {
    name: 'Meera Joshi',
    role: 'Founder, Metro Retail',
    service: 'Full Growth Retainer',
    quote:
      'Working directly with Maha Laxmi and her team feels like having an in-house growth department. Zero agency fluff.',
    rating: 5,
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is digital marketing?',
    a: 'Digital marketing uses online channels — search engines, social media, and websites — to reach the right audience at the moment they are looking for you. Maha Digital Hub applies result-driven strategies to help brands grow.',
  },
  {
    q: 'What does a digital marketing agency do?',
    a: 'We plan, build, and manage your complete online growth system — from custom websites and SEO to Meta Ads, Google Ads, and high-converting Reels.',
  },
  {
    q: 'Which services does Maha Digital Hub offer?',
    a: 'We offer Custom Website Design & E-Commerce, Google My Business Profile, Social Media Management, Video Editing & Reels, Meta Ads, Google Ads, and LinkedIn Optimization.',
  },
  {
    q: 'Do you serve clients outside Hyderabad?',
    a: 'Yes! While our head office is in Vidyanagar, Hyderabad, we work with businesses across India and international clients.',
  },
  {
    q: 'How long does it take to launch a website or see results?',
    a: 'Custom websites typically launch in 7–10 days. Paid ad campaigns (Meta & Google Ads) start generating leads within the first week, while SEO compounds over 60–90 days.',
  },
  {
    q: 'Are the strategies customized for my business?',
    a: 'Yes. Every website, ad creative, and SEO roadmap is tailored to your industry, target location, and budget.',
  },
];

const HOME_SERVICE_GROUPS = [
  {
    group: 'Digital Marketing',
    items: [
      'Google Ads',
      'Meta Ads (Facebook & Instagram)',
      'Lead Generation',
      'Social Media Marketing',
      'Search Engine Optimization (SEO)',
      'Social Media Management',
      'Video Editing',
      'Content Marketing',
      'LinkedIn Profile Optimization',
    ],
  },
  {
    group: 'Web Solutions & Branding',
    items: [
      'Website Design & Development',
      'E-Commerce Website',
      'Custom CMS Websites',
      'Branding & Logo Design',
      'Influencer Marketing',
    ],
  },
];

function HomeServiceDropdown({ value, onChange, dark = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={
          dark
            ? 'flex w-full items-center justify-between rounded-xl border border-white/25 bg-white/15 px-3 py-2.5 text-left text-sm text-white transition focus:border-white focus:outline-none'
            : `flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm transition focus:outline-none ${
                open
                  ? 'border-[#4F46E5] bg-white ring-2 ring-indigo-500/15'
                  : 'border-slate-200 bg-white hover:border-indigo-200'
              }`
        }
      >
        <span className={`truncate ${dark ? 'text-white' : 'font-medium text-[#0A1322]'}`}>
          {value || 'Select Service'}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          } ${dark ? 'text-white/80' : open ? 'text-[#4F46E5]' : 'text-slate-400'}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-68 overflow-y-auto rounded-2xl border border-indigo-100 bg-white p-2 text-left shadow-[0_18px_45px_-10px_rgba(15,23,42,0.18)]">
          {HOME_SERVICE_GROUPS.map((grp) => (
            <div key={grp.group} className="mb-2 last:mb-0">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                {grp.group}
              </div>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const isSelected = value === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        onChange(item);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition ${
                        isSelected
                          ? 'bg-indigo-50 font-semibold text-[#4F46E5]'
                          : 'text-[#1E293B] hover:bg-slate-50 hover:text-[#4F46E5]'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomeSections({ onNavigate }) {
  const [quickForm, setQuickForm] = useState({
    name: '',
    phone: '',
    service: 'SEO & Local SEO',
  });
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    role: '',
    service: 'Website & SEO',
    quote: '',
    rating: 5,
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.quote.trim()) return;
    const newReview = {
      name: reviewForm.name.trim(),
      role: reviewForm.role.trim() || 'Verified Business Client',
      service: reviewForm.service,
      quote: reviewForm.quote.trim(),
      rating: reviewForm.rating,
    };
    setReviews((prev) => [newReview, ...prev]);
    setReviewForm({
      name: '',
      role: '',
      service: 'Website & SEO',
      quote: '',
      rating: 5,
    });
    setReviewModalOpen(false);
  };
  const [openFaq, setOpenFaq] = useState(0);
  const [auditForm, setAuditForm] = useState({
    name: '',
    phone: '',
    need: 'SEO & Local SEO',
  });

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickForm.name.trim() || !quickForm.phone.trim()) return;
    toast.success(`Free audit requested for ${quickForm.name}! We will call ${quickForm.phone} shortly.`);
    setQuickForm({ name: '', phone: '', service: 'SEO & Local SEO' });
  };

  const handleAuditSubmit = (e) => {
    e.preventDefault();
    if (!auditForm.name.trim() || !auditForm.phone.trim()) return;
    toast.success(`Audit request received! Maha Digital Hub will reach out to ${auditForm.phone}.`);
    setAuditForm({ name: '', phone: '', need: 'SEO & Local SEO' });
  };

  return (
    <div className="bg-white text-[#0A1322]">
      {/* ================================================================
          1. QUICK AUDIT BAR + ABOUT US SPLIT
         ================================================================ */}
      <section className="bg-gradient-to-b from-[#F5F7FF] to-white pt-10 pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          {/* Gradient Quick Audit Bar */}
          <form
            onSubmit={handleQuickSubmit}
            className="flex flex-col items-stretch justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#4F46E5] via-[#3B52F8] to-[#1E5EFF] p-5 text-white shadow-xl shadow-indigo-500/20 lg:flex-row lg:items-center lg:px-8 lg:py-6"
          >
            <div className="shrink-0">
              <h2 className="text-lg font-extrabold leading-tight sm:text-xl">
                Let&rsquo;s start your digital journey
              </h2>
              <p className="mt-1 text-xs text-indigo-100">
                Free audit and a plan within 24 hours &mdash; no obligation.
              </p>
            </div>

            <div className="grid flex-1 gap-3 sm:grid-cols-3 lg:max-w-3xl">
              <input
                type="text"
                required
                placeholder="E.g. Ramesh Kumar"
                value={quickForm.name}
                onChange={(e) =>
                  setQuickForm({ ...quickForm, name: e.target.value })
                }
                className="rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm text-white placeholder:text-indigo-100/80 focus:border-white focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="+91 95736 36632"
                value={quickForm.phone}
                onChange={(e) =>
                  setQuickForm({ ...quickForm, phone: e.target.value })
                }
                className="rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm text-white placeholder:text-indigo-100/80 focus:border-white focus:outline-none"
              />
              <div className="flex gap-2">
                <HomeServiceDropdown
                  dark
                  value={quickForm.service}
                  onChange={(val) => setQuickForm({ ...quickForm, service: val })}
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#4F46E5] shadow-sm transition-transform hover:scale-[1.03]"
                >
                  Submit
                </button>
              </div>
            </div>
          </form>

          {/* About Us Split */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
            {/* Left Studio Visual */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2.5 shadow-xl shadow-indigo-950/10">
                <img
                  src={websiteDesignImg}
                  alt="Maha Digital Hub — Best Digital Marketing Agency in Hyderabad"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>

              {/* Top-left floating icon card */}
              <div className="absolute -left-3 -top-4 hidden rounded-2xl border border-indigo-100 bg-white p-3.5 shadow-lg sm:block">
                <BarChart3 className="h-6 w-6 text-[#4F46E5]" />
              </div>

              {/* Bottom-right floating stat pill */}
              <div className="absolute -bottom-4 right-4 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#1E5EFF] px-5 py-3 text-white shadow-lg">
                <div className="text-2xl font-extrabold leading-none">50+</div>
                <div className="mt-0.5 text-[11px] font-medium text-indigo-100">
                  Projects Delivered
                </div>
              </div>
            </div>

            {/* Right About Copy */}
            <div className="lg:col-span-7">
              <h2
                className="text-3xl font-extrabold leading-[1.15] text-[#0A1322] sm:text-4xl"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                Best{' '}
                <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                  Digital Marketing
                </span>{' '}
                Agency in Hyderabad
              </h2>

              <p className="mt-4 text-[15px] leading-[1.78] text-[#4B5563]">
                <strong>Maha Digital Hub</strong> is a full-service web
                development and digital marketing agency in Vidyanagar,
                Hyderabad specializing in Custom Websites, SEO, Google Ads,
                Meta Ads, Social Media Management, and Reels Video Editing.
                Recognized for creativity, reliability, and performance, we
                deliver measurable growth for ambitious businesses.
              </p>

              <ul className="mt-5 space-y-2.5 text-[14px] text-[#334155]">
                {[
                  'Results-Driven Strategies – We focus on conversions, not just clicks.',
                  'Industry Experts – Specialists in SEO, PPC, Web & Social Media.',
                  'Custom Strategies – Tailored solutions to fit your business needs.',
                  'Latest Marketing Trends – Stay ahead of competitors with our expertise.',
                ].map((text) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/about"
                onClick={(e) => handleNav(e, '/about')}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-3 text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
              >
                <span>About Maha Digital Hub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          2. OUR SERVICES INTERACTIVE ACCORDION STRIP
         ================================================================ */}
      <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          <div className="text-center">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Custom{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                Digital Marketing
              </span>{' '}
              Strategies for Every Business
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4B5563]">
              Take one service or the full engine &mdash; everything scoped to
              your goals, market and budget.
            </p>
          </div>

          {/* Interactive Horizontal Accordion Cards */}
          <div className="mt-12 flex flex-col gap-3 lg:h-[360px] lg:flex-row">
            {SERVICES_TABS.map((srv, idx) => {
              const Icon = srv.icon;
              const isActive = activeServiceIdx === idx;

              return (
                <div
                  key={srv.id}
                  onClick={() => setActiveServiceIdx(idx)}
                  className={`cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isActive
                      ? 'flex-[3.2] border-indigo-300 bg-white p-7 shadow-xl shadow-indigo-950/10'
                      : 'flex-[0.7] border-indigo-100 bg-white/90 p-4 hover:border-indigo-300 hover:bg-white'
                  }`}
                >
                  {isActive ? (
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white shadow-md">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-2xl font-extrabold text-[#0A1322]">
                          {srv.title}
                        </h3>
                        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563]">
                          {srv.desc}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {srv.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-center gap-2 text-xs font-medium text-[#334155]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#4F46E5]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5">
                        <a
                          href="/contact"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNav(e, '/contact');
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-5 py-2.5 text-xs font-bold text-white shadow-sm"
                        >
                          <span>{srv.cta}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-between lg:flex-col lg:py-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold text-[#0A1322] lg:[writing-mode:vertical-rl]">
                        {srv.short}
                      </span>
                      <span className="text-xs font-bold text-slate-300">
                        {srv.num}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          3. MEET THE CEO & INSTAGRAM REELS
         ================================================================ */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          <div className="text-center">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Meet the{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                CEO
              </span>{' '}
              &bull; follow the journey
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left Founder Card */}
            <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-5 shadow-lg shadow-indigo-950/5 sm:grid-cols-12 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:col-span-5">
                <img
                  src={mahaLakshmiImg}
                  alt="Maha Lakshmi — Founder & CEO, Maha Digital Hub"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7">
                <span className="inline-block rounded-full bg-[#4F46E5] px-3 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                  Founder &amp; CEO
                </span>
                <h3 className="mt-2.5 text-xl font-extrabold text-[#0A1322]">
                  Maha Lakshmi
                </h3>
                <p className="text-xs font-medium text-[#4F46E5]">
                  Founder &amp; CEO, Maha Digital Hub
                </p>
                <p className="mt-3 text-xs italic leading-relaxed text-[#4B5563]">
                  &ldquo;Marketing that pays for itself &mdash; that has been
                  our only goal from day one.&rdquo;
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-indigo-100 pt-4 text-center">
                  <div>
                    <div className="text-base font-extrabold text-[#4F46E5]">
                      50+
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">
                      Clients
                    </div>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#4F46E5]">
                      100%
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">
                      Ownership
                    </div>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#4F46E5]">
                      Hyd
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase">
                      India
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <a
                    href="tel:+919573636632"
                    aria-label="Call Maha Digital Hub"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-[#4F46E5] hover:bg-[#4F46E5] hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://wa.me/919573636632"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp Maha Digital Hub"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-emerald-600 hover:bg-emerald-600 hover:text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://instagram.com/mahaa_digital_hub"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200 bg-white text-pink-600 hover:bg-pink-600 hover:text-white"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Instagram Reels Showcase */}
            <div className="rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-5 shadow-lg shadow-indigo-950/5 lg:col-span-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F97316] via-[#EC4899] to-[#7C3AED] text-white">
                    <InstagramIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0A1322]">
                      @mahaaa_digital_hub
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Instagram Reels &amp; Growth Tips
                    </div>
                  </div>
                </div>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-bold text-white hover:opacity-90"
                >
                  Follow
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { title: 'Website Speed', img: websiteDesignImg },
                  { title: 'Meta Ad Hacks', img: facebookAdsImg },
                  { title: 'Google ROI', img: googleAdsImg },
                  { title: 'Reels Editing', img: videoEditingImg },
                ].map((reel) => (
                  <div
                    key={reel.title}
                    className="group relative aspect-[9/14] overflow-hidden rounded-2xl border border-indigo-100 bg-[#0A1322]"
                  >
                    <img
                      src={reel.img}
                      alt={reel.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#4F46E5] shadow-md">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 left-2.5 text-[11px] font-bold text-white">
                      {reel.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          4. WHY CHOOSE US (01 - 04)
         ================================================================ */}
      <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          <div className="text-center">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Why We&rsquo;re the Right Choice for Your{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                Business
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#4B5563]">
              We don&rsquo;t just offer digital marketing services &mdash; we
              offer solutions that drive measurable growth.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg shadow-indigo-950/5 transition-all hover:-translate-y-1 hover:border-indigo-300"
                >
                  <span className="absolute right-5 top-4 text-4xl font-black text-indigo-100">
                    {item.num}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0A1322]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          5. HOW WE WORK + INDUSTRIES WE SERVE
         ================================================================ */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          {/* How We Work */}
          <div className="text-center">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              A proven process,{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                not guesswork
              </span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#4B5563]">
              Four steps from first call to compounding results &mdash; with a
              report at every stage.
            </p>
          </div>

          <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-7 hidden h-0.5 bg-gradient-to-r from-indigo-200 via-[#4F46E5] to-indigo-200 lg:block"
            />
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative text-center">
                  <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white shadow-lg shadow-indigo-500/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0A1322]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Industries We Serve */}
          <div className="mt-20 text-center">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Deep experience in{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                your industry
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.title}
                  className={`rounded-3xl border p-6 transition-all ${
                    ind.featured
                      ? 'border-[#4F46E5] bg-[#F8FAFF] shadow-xl shadow-indigo-500/10'
                      : 'border-indigo-100 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-[#4F46E5]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0A1322]">
                    {ind.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                    {ind.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {ind.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-indigo-100 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          6. OUR CLIENTS MARQUEE + TESTIMONIALS
         ================================================================ */}
      <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            50+ brands trust{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              Maha Digital Hub
            </span>
          </h2>
        </div>

        <div className="marquee-wrap relative mt-10">
          {/* Left & Right Soft Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F8FAFF] via-[#F8FAFF]/85 to-transparent sm:w-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F8FAFF] via-[#F8FAFF]/85 to-transparent sm:w-40"
          />

          {/* Center Glowing Brand Badge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white p-2 shadow-[0_10px_32px_rgba(79,70,229,0.35)] ring-4 ring-white">
              <img
                src={mahaLogo}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="space-y-4 py-2">
            {/* Row 1: Scrolls Left */}
            <div className="flex overflow-hidden">
              <div className="marquee-left flex w-max gap-4">
                {[...CLIENT_ROW_ONE, ...CLIENT_ROW_ONE].map((item, idx) => (
                  <div
                    key={`r1-${idx}-${item.name}`}
                    className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${item.color}`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="text-[13.5px] font-semibold leading-tight text-[#0A1322] whitespace-nowrap">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-slate-500 whitespace-nowrap">
                        {item.meta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Scrolls Right */}
            <div className="flex overflow-hidden">
              <div className="marquee-right flex w-max gap-4">
                {[...CLIENT_ROW_TWO, ...CLIENT_ROW_TWO].map((item, idx) => (
                  <div
                    key={`r2-${idx}-${item.name}`}
                    className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${item.color}`}
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="text-[13.5px] font-semibold leading-tight text-[#0A1322] whitespace-nowrap">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-slate-500 whitespace-nowrap">
                        {item.meta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20 overflow-hidden">
          <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              What They&rsquo;re Saying About{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                Maha Digital Hub
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              Over 50+ businesses across Hyderabad and India scaled &mdash; every project delivered with care, precision, and zero compromise on quality.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:-translate-y-0.5 hover:shadow-indigo-600/35"
              >
                <Plus className="h-3.5 w-3.5" />
                Write a Review
              </button>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A1322] shadow-2xs transition hover:border-indigo-300 hover:text-[#4F46E5]"
              >
                Complaints &amp; Suggestions
              </a>
            </div>
          </div>

          <div className="marquee-wrap relative mt-10">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFF] to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFF] to-transparent sm:w-28" />
            <div className="marquee-left flex w-max gap-5 py-2">
              {[...reviews, ...reviews].map((t, idx) => (
                <div
                  key={`${t.name}-${idx}`}
                  className="flex w-[330px] shrink-0 flex-col justify-between rounded-2xl border border-indigo-100/80 bg-white p-6 shadow-md shadow-indigo-950/5 transition hover:border-indigo-200 hover:shadow-lg sm:w-[370px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(t.rating || 5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified Client
                      </span>
                    </div>
                    <p className="mt-4 text-[13.5px] leading-relaxed text-[#4B5563]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[#0A1322]">
                        {t.name}
                      </div>
                      <div className="truncate text-[11.5px] text-[#64748B]">
                        {t.role}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-indigo-100 bg-indigo-50/70 px-2.5 py-1 text-[10.5px] font-semibold text-[#4F46E5]">
                      {t.service}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {reviewModalOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
              role="dialog"
              aria-modal="true"
              aria-labelledby="review-modal-title"
            >
              <div className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl">
                <div className="flex items-center justify-between">
                  <h3
                    id="review-modal-title"
                    className="text-lg font-extrabold text-[#0A1322]"
                    style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                  >
                    Share Your Experience
                  </h3>
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="rounded-full px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    Close
                  </button>
                </div>
                <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewForm.name}
                      onChange={(e) =>
                        setReviewForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="e.g. Vikram Rao"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                        Role / Business
                      </label>
                      <input
                        type="text"
                        value={reviewForm.role}
                        onChange={(e) =>
                          setReviewForm((f) => ({ ...f, role: e.target.value }))
                        }
                        placeholder="Founder, Studio X"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                        Service
                      </label>
                      <select
                        value={reviewForm.service}
                        onChange={(e) =>
                          setReviewForm((f) => ({ ...f, service: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                      >
                        <option>Website &amp; SEO</option>
                        <option>Meta &amp; Google Ads</option>
                        <option>Social Media &amp; Reels</option>
                        <option>GMB Optimization</option>
                        <option>Custom Storefront</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0A1322]">
                      Your Review *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={reviewForm.quote}
                      onChange={(e) =>
                        setReviewForm((f) => ({ ...f, quote: e.target.value }))
                      }
                      placeholder="How did Maha Digital Hub help your business grow?"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-[#0A1322] outline-hidden focus:border-[#4F46E5]"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setReviewModalOpen(false)}
                      className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-5 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/25"
                    >
                      Publish Review
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          7. FAQ + FREE AUDIT FORM + FINAL GRADIENT BANNER
         ================================================================ */}
      <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Empowering Growth with{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              Innovation
            </span>
          </h2>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* Left FAQ Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border px-5 py-4 transition-colors ${
                      isOpen
                        ? 'border-[#4F46E5] bg-[#F8FAFF]'
                        : 'border-slate-200 bg-white hover:border-indigo-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between text-left text-sm font-bold text-[#0A1322]"
                    >
                      <span>{item.q}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Free Audit Card */}
            <form
              onSubmit={handleAuditSubmit}
              className="rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-6 shadow-xl shadow-indigo-950/5 sm:p-8 lg:col-span-5"
            >
              <h3 className="text-xl font-extrabold text-[#0A1322]">
                Request your free audit
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Ramesh Kumar"
                    value={auditForm.name}
                    onChange={(e) =>
                      setAuditForm({ ...auditForm, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 95736 36632"
                    value={auditForm.phone}
                    onChange={(e) =>
                      setAuditForm({ ...auditForm, phone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                    What do you need?
                  </label>
                  <HomeServiceDropdown
                    value={auditForm.need}
                    onChange={(val) => setAuditForm({ ...auditForm, need: val })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
                >
                  Get my free audit
                </button>
              </div>
            </form>
          </div>

          {/* Bottom Gradient CTA Banner */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#4F46E5] via-[#3B52F8] to-[#1E5EFF] p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2
                className="text-2xl font-extrabold leading-tight sm:text-4xl"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                Helping Your Business
                <span className="block">in the Smartest Way Possible</span>
              </h2>
            </div>

            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0A1322] shadow-md transition-transform hover:scale-[1.03]"
            >
              <span>Book a 20-min call</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
