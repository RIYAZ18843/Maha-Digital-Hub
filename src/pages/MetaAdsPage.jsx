import {
  Target,
  Sparkles,
  Layers,
  TrendingUp,
  BarChart3,
  FileText,
} from 'lucide-react';
import AdsServiceTemplate from '../components/AdsServiceTemplate';
import metaAdsHero from '../assets/heroes/india-meta-ads-hero.jpg';

const META_ADS_CONFIG = {
  badgeLabel: 'Meta Ads',
  priceBadge: 'Facebook & IG Ads from ₹3,000',
  heroLogo: (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      <defs>
        <linearGradient id="metaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0081FB" />
          <stop offset="50%" stopColor="#0064E0" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <path
        d="M19.5 20C12.8 20 8 25.9 8 33.4c0 6.8 4.1 11.6 9.8 11.6 4.5 0 7.7-2.8 12.2-9.6l2.1-3.2 2.1 3.2c4.5 6.8 7.7 9.6 12.2 9.6 5.7 0 9.8-4.8 9.8-11.6C56 25.9 51.2 20 44.5 20c-4.7 0-8.1 3-12.5 9.6C27.6 23 24.2 20 19.5 20zm0 5.4c2.8 0 5.2 2.2 8.7 7.6-3.2 4.9-5.5 6.6-8.4 6.6-3 0-5.4-2.5-5.4-6.2 0-4.4 2.1-8 5.1-8zm25 0c3 0 5.1 3.6 5.1 8 0 3.7-2.4 6.2-5.4 6.2-2.9 0-5.2-1.7-8.4-6.6 3.5-5.4 5.9-7.6 8.7-7.6z"
        fill="url(#metaGrad)"
      />
    </svg>
  ),
  heroImage: metaAdsHero,
  heroAlt: 'Meta Ads Facebook and Instagram Advertising by Maha Digital Hub',
  heroHeadline: 'Scroll-Stopping Creatives. Higher ROAS.',
  heroSubheadline:
    'High-converting Facebook & Instagram Reels, Carousel, and Lead Generation campaigns engineered by Maha Digital Hub for maximum return on ad spend.',
  overviewParagraphs: [
    'Your customers spend hours every day scrolling Instagram Reels, Stories, and Facebook Feeds. Meta Ads allow your business to interrupt the scroll with compelling visuals, build instant desire, and capture leads or WhatsApp enquiries in a single tap.',
    'At Maha Digital Hub in Vidyanagar, Hyderabad, we combine performance creative production (Reels, static posters, and carousels) with Meta Pixel & Conversions API tracking to scale local businesses, clinics, real estate projects, and D2C brands.',
  ],
  whatIsHeading: 'What Are Meta Ads Services?',
  whatIsBullets: [
    'Full-funnel advertising across Instagram Reels, Stories, Feed & Facebook.',
    'Precision targeting by location, age, interests, behaviors, and Lookalikes.',
    'Direct-response WhatsApp, Instant Lead Form, and Website Purchase objectives.',
    'Continuous creative testing so ad fatigue never kills your ROAS.',
  ],
  servicesSectionTitle: 'Meta Ads Services',
  servicesTabs: [
    {
      title: 'Campaign Setup & Funnel Strategy',
      description:
        'We architect full-funnel Meta Ads accounts separating cold prospecting (TOF), engagement retargeting (MOF), and high-intent conversion campaigns (BOF) so your budget scales predictably.',
      bullets: [
        'CBO & ABO budget allocation based on creative winners',
        'Click-to-WhatsApp, Instant Forms & Website Sales funnels',
        'Clean naming conventions and pixel event prioritization',
      ],
    },
    {
      title: 'Reels & Ad Creative Production',
      description:
        'Creative is the #1 lever on Meta today. Our team scripts, shoots, and edits thumb-stopping Instagram Reels, motion graphics, and high-contrast static ads.',
      bullets: [
        '3-second hook optimization for Reels & Stories',
        'Carousel storytelling for multi-product or service showcases',
        'Weekly creative refresh to beat ad fatigue',
      ],
    },
    {
      title: 'Advantage+ Shopping & Catalog Ads',
      description:
        'For D2C and e-commerce brands, we connect your product catalog to Advantage+ Shopping Campaigns and Dynamic Product Ads to recover abandoned carts automatically.',
      bullets: [
        'Meta Commerce Manager & product catalog feed sync',
        'Dynamic retargeting for ViewContent & AddToCart users',
        'ROAS-focused scaling on winning product collections',
      ],
    },
    {
      title: 'Retargeting & Lookalike Audiences',
      description:
        'Turn warm website visitors, Instagram engagers, and past customer lists into repeat buyers using layered retargeting and 1%–3% Lookalike audiences.',
      bullets: [
        'Custom audiences from video viewers & IG profile visitors',
        'Lookalike expansion seeded from your best customers',
        'Exclusion rules so you never pay twice for converted leads',
      ],
    },
    {
      title: 'Pixel & Conversions API (CAPI)',
      description:
        'Accurate tracking is essential after iOS privacy updates. We configure both browser Meta Pixel and server-side Conversions API for reliable attribution.',
      bullets: [
        'Domain verification & aggregated event measurement',
        'Deduplicated PageView, Lead, InitiateCheckout & Purchase events',
        'Higher Event Match Quality scores for smarter algorithm learning',
      ],
    },
    {
      title: 'Audience & Competitor Ad Research',
      description:
        'We analyze Meta Ad Library competitors, local Hyderabad demographics, and buyer objections before spending a single rupee.',
      bullets: [
        'Competitor creative & offer benchmarking',
        'Geo-radius targeting for local clinics, stores & real estate',
        'Interest stacking & broad-targeting validation',
      ],
    },
    {
      title: 'A/B Creative & Hook Testing',
      description:
        'Instead of guessing which poster or reel will win, we run structured split tests across hooks, captions, and calls-to-action.',
      bullets: [
        'Hook-rate & hold-rate video performance analysis',
        'Copy testing: problem-agitate-solve vs. social proof',
        'Rapidly scaling top 20% winning creatives',
      ],
    },
    {
      title: 'ROAS Reporting & Scaling',
      description:
        'Clear weekly breakdowns of ad spend, cost per lead, WhatsApp conversations started, and purchase ROAS — zero vanity metrics.',
      bullets: [
        'Weekly CPL, CTR, CPM & ROAS performance summaries',
        'Lead quality feedback loop with your sales team',
        'Controlled vertical & horizontal budget scaling',
      ],
    },
  ],
  processSteps: [
    {
      icon: FileText,
      title: 'Account & Pixel Audit',
      description:
        'We inspect your Meta Business Manager, ad account history, Pixel/CAPI setup, and past creatives to uncover tracking gaps and quick wins.',
    },
    {
      icon: Target,
      title: 'Audience & Competitor Research',
      description:
        'We map your ideal customer profile across Hyderabad or pan-India and study competitor ads to craft an irresistible offer angle.',
    },
    {
      icon: Layers,
      title: 'Funnel & Campaign Setup',
      description:
        'We launch structured prospecting and retargeting campaigns optimized for Leads, WhatsApp messages, or Website Purchases.',
    },
    {
      icon: Sparkles,
      title: 'Creative & Reels Production',
      description:
        'Our designers and video editors produce high-converting Reels, carousels, and ad copy tailored to each Meta placement.',
    },
    {
      icon: TrendingUp,
      title: 'Daily ROAS Optimization',
      description:
        'We monitor CPL, frequency, and hook rates daily — cutting losing ad sets fast and shifting budget to top-performing creatives.',
    },
    {
      icon: BarChart3,
      title: 'Reporting & Scaling',
      description:
        'You receive transparent reports on leads, WhatsApp enquiries, and ROAS alongside a clear plan to scale winning campaigns.',
    },
  ],
  featureCards: [
    {
      title: 'Hyper-Local & Interest Targeting',
      description:
        'Reach exact Hyderabad neighborhoods, high-income pin codes, or pan-India interest segments with pinpoint Meta audience controls.',
    },
    {
      title: 'Reels & Carousel Creatives',
      description:
        'Vertical 9:16 Reels and interactive multi-card carousels built specifically to stop thumbs and drive taps.',
    },
    {
      title: 'Pixel & CAPI Tracking',
      description:
        'Clean browser + server-side event tracking so Meta’s algorithm learns faster and reports accurate leads and purchases.',
    },
    {
      title: 'Competitor Ad Spy',
      description:
        'Reverse-engineer what offers and visual hooks are working in your niche so your brand stands out immediately.',
    },
    {
      title: 'Retargeting Funnels',
      description:
        'Re-engage website visitors, Reels viewers, and Instagram profile engagers with social proof and limited-time offers.',
    },
    {
      title: 'Brand Recall & Reach',
      description:
        'Build massive local visibility across Facebook and Instagram so prospects recognize and trust your business before enquiring.',
    },
  ],
  caseStudies: [
    {
      industry: 'E-commerce Website',
      resultBadge: '4.2x ROAS in 60 Days',
      summary:
        'An Indian D2C skincare brand needed profitable scaling. We launched UGC-style Reels paired with Advantage+ Shopping and Dynamic Cart Retargeting, achieving a 4.2x ROAS while cutting CPA by 31%.',
    },
    {
      industry: 'Local Business',
      resultBadge: '180+ WhatsApp Enquiries/Mo',
      summary:
        'A Hyderabad salon & studio wanted consistent weekend bookings. Using 5km radius targeting around Vidyanagar and Click-to-WhatsApp Reels ads, they booked 180+ monthly enquiries.',
    },
    {
      industry: 'B2B Company',
      resultBadge: '35% Lower Cost Per Lead',
      summary:
        'Using Meta Instant Lead Forms with custom qualifying questions, we filtered out casual clicks and delivered sales-ready B2B distributor enquiries at 35% lower CPL.',
    },
    {
      industry: 'Healthcare Provider',
      resultBadge: '2.6x Appointment Growth',
      summary:
        'For a dental & dermatology clinic, doctor-led educational Reels combined with local retargeting grew monthly consultation bookings by 2.6x.',
    },
    {
      industry: 'Educational Institution',
      resultBadge: '650+ Admission Leads',
      summary:
        'Carousel and Reels campaigns showcasing campus placements and student stories generated 650+ verified admission leads during the intake window.',
    },
  ],
  faqs: [
    {
      q: 'What is the difference between Meta Ads and boosting a post?',
      a: 'Boosting a post only optimizes for basic likes or reach with limited targeting. Professional Meta Ads Manager campaigns use conversion objectives (Leads, WhatsApp, Purchases), Pixel/CAPI tracking, A/B creative testing, and retargeting funnels for real ROI.',
    },
    {
      q: 'How much do Meta Ads management plans cost at Maha Digital Hub?',
      a: 'Meta Ads (Facebook & Instagram) management starts from ₹3,000, with full creative + Reels packages also available. Your daily ad spend goes directly to Meta.',
    },
    {
      q: 'Do you create the ad posters and Reels videos too?',
      a: 'Yes! Our creative team handles static ad designs, carousels, and short-form Reels editing so your campaigns always have fresh, high-converting visuals.',
    },
    {
      q: 'Can Meta Ads send leads directly to my WhatsApp?',
      a: 'Yes. Click-to-WhatsApp campaigns are one of our top-performing setups for Hyderabad local businesses, clinics, and real estate brands.',
    },
  ],
};

export default function MetaAdsPage({ onNavigate }) {
  return <AdsServiceTemplate config={META_ADS_CONFIG} onNavigate={onNavigate} />;
}
