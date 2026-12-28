import { useState } from 'react';
import {
  Palette,
  Smartphone,
  CloudCog,
  Search,
  MessageCircle,
  Camera,
  MapPin,
  FileText,
  Gauge,
  ShieldCheck,
  CreditCard,
  Code2,
  ArrowRight,
  TrendingUp,
  Share2,
  Video,
  Store,
  Briefcase,
} from 'lucide-react';

const CATEGORIES = [
  { id: 'All', label: 'All Deliverables', count: 17 },
  { id: 'Design & UX', label: 'Design & UX', count: 3 },
  { id: 'Digital Marketing', label: 'Digital Marketing', count: 6 },
  { id: 'Growth & Leads', label: 'Growth & Leads', count: 5 },
  { id: 'Tech & Ownership', label: 'Tech & Ownership', count: 3 },
];

const RIBBON_THEMES = [
  'from-[#ff0058] to-[#ffbc00]',
  'from-[#ff0058] via-[#a855f7] to-[#03a9f4]',
  'from-[#03a9f4] to-[#22c55e]',
];

const FEATURES = [
  {
    id: '01',
    category: 'Design & UX',
    title: 'Premium Website Design',
    description:
      'Bespoke visual hierarchy and typography crafted in Figma around your brand positioning — never a recycled template.',
    badge: 'Bespoke Figma UI',
    icon: Palette,
  },
  {
    id: '02',
    category: 'Design & UX',
    title: 'Mobile Responsive',
    description:
      'Fluid spacing, fast touch targets, and pixel-accurate breakpoints tested across phones, tablets, and desktops.',
    badge: 'All Viewports',
    icon: Smartphone,
  },
  {
    id: '03',
    category: 'Design & UX',
    title: 'Custom Admin & CMS',
    description:
      'Update pages, pricing, products, and offers yourself anytime — backed by a recorded walkthrough on handover.',
    badge: 'Self-Serve CMS',
    icon: CloudCog,
  },
  {
    id: '04',
    category: 'Growth & Leads',
    title: 'SEO Optimized',
    description:
      'Clean semantic HTML, structured JSON-LD schema markup, Open Graph tags, and 99/100 Core Web Vitals speed.',
    badge: '99/100 Speed',
    icon: Search,
  },
  {
    id: '05',
    category: 'Growth & Leads',
    title: 'WhatsApp Integration',
    description:
      'Contextual pre-filled WhatsApp triggers placed at key decision points to turn visitors into live sales chats.',
    badge: '1-Tap Routing',
    icon: MessageCircle,
  },
  {
    id: '06',
    category: 'Growth & Leads',
    title: 'Instagram Integration',
    description:
      'Live brand reels, social proof, and curated visual galleries synced cleanly directly into your storefront.',
    badge: 'Live Feed',
    icon: Camera,
  },
  {
    id: '07',
    category: 'Growth & Leads',
    title: 'Google Maps',
    description:
      'Interactive directions, live opening hours, and verified customer reviews wired in to drive local walk-ins.',
    badge: 'Local Walk-Ins',
    icon: MapPin,
  },
  {
    id: '08',
    category: 'Growth & Leads',
    title: 'Lead Forms',
    description:
      'Validated multi-step enquiry flows with spam filtering and instant email notifications plus WhatsApp alerts.',
    badge: 'Instant Alerts',
    icon: FileText,
  },
  {
    id: '09',
    category: 'Tech & Ownership',
    title: 'Fast Edge Hosting',
    description:
      'Production deployment on Vercel, Hostinger, or GoDaddy configured for global edge caching and sub-second load.',
    badge: 'Sub-1s TTFB',
    icon: Gauge,
  },
  {
    id: '10',
    category: 'Tech & Ownership',
    title: 'SSL & Security',
    description:
      'Always-on HTTPS encryption, sanitized API routes, rate limiting, and role-protected admin dashboards.',
    badge: 'TLS 1.3 Hardened',
    icon: ShieldCheck,
  },
  {
    id: '12',
    category: 'Tech & Ownership',
    title: '100% Code Ownership',
    description:
      'Full Next.js, React, TypeScript & Node/MySQL GitHub repository, domain DNS, and credentials handed over on launch.',
    badge: 'Full Git Repo',
    icon: Code2,
  },
  {
    id: '13',
    category: 'Digital Marketing',
    title: 'Google Ads & PPC',
    description:
      'High-intent search and display campaigns with conversion tracking and tight keyword targeting to maximize every rupee.',
    badge: 'High-Intent Search',
    icon: TrendingUp,
  },
  {
    id: '14',
    category: 'Digital Marketing',
    title: 'Meta Ads (FB & IG)',
    description:
      'Scroll-stopping Facebook & Instagram lead-generation ads starting from ₹3,000, built for steady daily WhatsApp enquiries.',
    badge: 'From ₹3,000',
    icon: Share2,
  },
  {
    id: '15',
    category: 'Digital Marketing',
    title: 'Social Media Management',
    description:
      '20 custom posts, 5 AI videos, and direct shoot & editing every month to keep your brand active and engaging.',
    badge: '20 Posts + 5 AI',
    icon: Camera,
  },
  {
    id: '16',
    category: 'Digital Marketing',
    title: 'Reels & Video Editing',
    description:
      '10 high-retention vertical reels with hooks, motion captions, and pro color grading tailored for Instagram & YouTube Shorts.',
    badge: '10 Reels Package',
    icon: Video,
  },
  {
    id: '17',
    category: 'Digital Marketing',
    title: 'Google My Business',
    description:
      'Complete GMB profile setup, local SEO keywords, and category optimization to rank at the top of Hyderabad Maps.',
    badge: 'Local Maps Rank',
    icon: Store,
  },
  {
    id: '18',
    category: 'Digital Marketing',
    title: 'LinkedIn Optimization',
    description:
      'Executive headline, banner, and authority-driven profile positioning designed to attract B2B clients and decision-makers.',
    badge: 'B2B Authority',
    icon: Briefcase,
  },
];

export default function EngineeredSection() {
  const [activeCategory, setActiveCategory] = useState('Digital Marketing');

  const visibleFeatures =
    activeCategory === 'All'
      ? FEATURES
      : FEATURES.filter((item) => item.category === activeCategory);

  return (
    <section className="border-t border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <h2
              className="text-[clamp(1.45rem,2.9vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#0A1322] sm:whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Engineered for{' '}
              <span className="text-[#4F46E5]">Unfair Advantage.</span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.6] text-slate-600 lg:max-w-none">
              Every website and digital marketing campaign ships complete with
              design, lead capture, performance tracking, and full ownership.
            </p>
          </div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Filter deliverables"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-200/90 bg-slate-50 p-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)] xl:shrink-0 xl:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#0A1322] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-white hover:text-[#0A1322]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skewed Gradient Glow Glass Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((item, idx) => {
            const Icon = item.icon;
            const ribbon = RIBBON_THEMES[idx % RIBBON_THEMES.length];

            return (
              <div
                key={item.id}
                className="group relative flex items-center justify-center py-8"
              >
                {/* Skewed Sharp Gradient Ribbon */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-12 h-full w-1/2 skew-x-[15deg] rounded-xl bg-gradient-to-br ${ribbon} transition-all duration-500 group-hover:left-4 group-hover:w-[calc(100%-2rem)] group-hover:skew-x-0`}
                />

                {/* Skewed Blurred Glow Layer */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-12 h-full w-1/2 skew-x-[15deg] rounded-xl bg-gradient-to-br ${ribbon} opacity-75 blur-2xl transition-all duration-500 group-hover:left-4 group-hover:w-[calc(100%-2rem)] group-hover:skew-x-0`}
                />

                {/* Frosted Glass Content Card */}
                <div className="relative z-10 flex w-full flex-col justify-between rounded-xl border border-white/35 bg-slate-950/60 p-7 text-white shadow-[0_10px_30px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
                        <Icon className="h-4 w-4 stroke-[1.8]" />
                        <span>{item.category}</span>
                      </span>
                      <span className="font-mono text-[11px] text-white/60">
                        {item.id}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[20px] font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-white/90">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-[12px] font-bold text-[#0A1322] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                      <span>{item.badge}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#4F46E5]" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
