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
  Code2,
  TrendingUp,
  Share2,
  Video,
  Store,
  Briefcase,
  Sparkles,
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
} from 'lucide-react';

import websiteDesignImg from '../../assets/carousel/website-design.jpg';
import facebookAdsImg from '../../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../../assets/carousel/google-ads.jpg';
import paidAdsImg from '../../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../../assets/carousel/social-media.jpg';
import gmbProfileImg from '../../assets/carousel/gmb-profile.jpg';
import videoEditingImg from '../../assets/carousel/video-editing.jpg';
import mahaLakshmiImg from '../../assets/team/maha-lakshmi.jpg';
import mahaLogo from '../../assets/Maha-Digital-Hub-Logo.jpeg';

export const HOMEPAGE_MEDIA = {
  websiteDesignImg,
  facebookAdsImg,
  googleAdsImg,
  paidAdsImg,
  socialMediaImg,
  gmbProfileImg,
  videoEditingImg,
  mahaLakshmiImg,
  mahaLogo,
};

export const AGENCY_CARDS = [
  { title: 'Website Design', src: websiteDesignImg },
  { title: 'Facebook Ads', src: facebookAdsImg },
  { title: 'Google Ads', src: googleAdsImg },
  { title: 'Paid Ads', src: paidAdsImg },
  { title: 'Social Media', src: socialMediaImg },
  { title: 'GMB Profile', src: gmbProfileImg },
  { title: 'Video Editing', src: videoEditingImg },
  { title: 'Website Design', src: websiteDesignImg },
  { title: 'Facebook Ads', src: facebookAdsImg },
  { title: 'Google Ads', src: googleAdsImg },
];

export const HERO_SLIDES = [
  {
    badge: 'BEST DIGITAL MARKETING AGENCY IN HYDERABAD',
    line1: 'Best Digital Marketing',
    line2Prefix: 'Agency in',
    line2Highlight: 'Hyderabad',
    subline:
      'Boost your Brand with innovative digital solutions for growth and visibility.',
  },
  {
    badge: 'WEB DESIGN & DEVELOPMENT',
    line1: 'We are the Expert',
    line2Prefix: 'Digital Marketing',
    line2Highlight: 'Agency',
    subline:
      'We help businesses grow with data-driven SEO, social media, and paid advertising strategies.',
  },
  {
    badge: 'TRUSTED BY 50+ INDIAN BRANDS',
    line1: 'Grow Your Business',
    line2Prefix: 'with',
    line2Highlight: 'Maha Digital Hub',
    subline:
      'Custom websites, Meta & Google Ads, SEO, and high-converting reels crafted by our Hyderabad team to scale your brand faster.',
  },
];

export const DELIVERABLE_CATEGORIES = [
  { id: 'All', label: 'All Deliverables', count: 17 },
  { id: 'Design & UX', label: 'Design & UX', count: 3 },
  { id: 'Digital Marketing', label: 'Digital Marketing', count: 6 },
  { id: 'Growth & Leads', label: 'Growth & Leads', count: 5 },
  { id: 'Tech & Ownership', label: 'Tech & Ownership', count: 3 },
];

export const RIBBON_THEMES = [
  'from-[#ff0058] to-[#ffbc00]',
  'from-[#ff0058] via-[#a855f7] to-[#03a9f4]',
  'from-[#03a9f4] to-[#22c55e]',
];

export const DELIVERABLE_FEATURES = [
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
      'Scroll-stopping Facebook & Instagram lead-generation ads built for steady daily WhatsApp enquiries.',
    badge: 'Daily WhatsApp Leads',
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

export const ABOUT_BULLETS = [
  'Results-Driven Strategies – We focus on conversions, not just clicks.',
  'Industry Experts – Specialists in SEO, PPC, Web & Social Media.',
  'Custom Strategies – Tailored solutions to fit your business needs.',
  'Latest Marketing Trends – Stay ahead of competitors with our expertise.',
];

export const SERVICES_TABS = [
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

export const REELS_SHOWCASE = [
  { title: 'Website Speed', img: websiteDesignImg },
  { title: 'Meta Ad Hacks', img: facebookAdsImg },
  { title: 'Google ROI', img: googleAdsImg },
  { title: 'Reels Editing', img: videoEditingImg },
];

export const WHY_CHOOSE_ITEMS = [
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

export const HOME_PROCESS_STEPS = [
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

export const INDUSTRIES = [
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

export const CLIENT_ROW_ONE = [
  { initials: 'AD', name: 'Apex Diagnostics', meta: 'Website + Local SEO · Hyderabad', color: 'bg-blue-600' },
  { initials: 'EL', name: 'Éloraine D2C', meta: 'E-Commerce + Meta Ads · Mumbai', color: 'bg-emerald-600' },
  { initials: 'UN', name: 'Urban Nest Realty', meta: 'Lead Funnel + Reels · Hyderabad', color: 'bg-violet-600' },
  { initials: 'VA', name: 'Veda Academy', meta: 'Google Ads + SEO · Bengaluru', color: 'bg-rose-500' },
  { initials: 'GL', name: 'GreenLeaf Organics', meta: 'Shopify + Performance · Pune', color: 'bg-teal-600' },
  { initials: 'PS', name: 'Prathibha Schools', meta: 'Admissions Ads · Hyderabad', color: 'bg-indigo-600' },
  { initials: 'SF', name: 'Surya Foods', meta: 'Web App + Branding · Hyderabad', color: 'bg-amber-500' },
];

export const CLIENT_ROW_TWO = [
  { initials: 'MD', name: 'Metro Dental Care', meta: 'GMB + Patient Leads · Hyderabad', color: 'bg-sky-600' },
  { initials: 'SV', name: 'Sri Vasista Edu', meta: 'Meta Ads + Reels · Vijayawada', color: 'bg-pink-600' },
  { initials: 'SH', name: 'Studio Hyderabad', meta: 'Portfolio + SEO · Vidyanagar', color: 'bg-purple-600' },
  { initials: 'GS', name: 'Glow Studio', meta: 'Booking Site + IG Reels · Bengaluru', color: 'bg-lime-600' },
  { initials: 'FC', name: 'FitCore Club', meta: 'Social Media + Ads · Pune', color: 'bg-orange-500' },
  { initials: 'NR', name: 'Noor Roasters', meta: 'E-Commerce Store · Dubai', color: 'bg-cyan-600' },
  { initials: 'AA', name: 'Aarav Advisors', meta: 'LinkedIn + Web · Hyderabad', color: 'bg-emerald-500' },
];

export const INITIAL_REVIEWS = [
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

export const HOME_FAQ_ITEMS = [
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

export const HOME_SERVICE_GROUPS = [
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
