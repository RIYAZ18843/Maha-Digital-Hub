import {
  Search,
  BarChart3,
  Target,
  Sparkles,
  TrendingUp,
  FileText,
} from 'lucide-react';
import AdsServiceTemplate from '../components/AdsServiceTemplate';
import googleAdsHero from '../assets/heroes/agency-client-meeting-hero.jpg';

const GOOGLE_ADS_CONFIG = {
  badgeLabel: 'Google Ads',
  priceBadge: 'Starts from ₹5,000',
  heroLogo: (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      <path
        d="M44.5 11.2c-2.6-1.5-6-.6-7.5 2L19.6 43.3c-1.5 2.6-.6 6 2 7.5 2.6 1.5 6 .6 7.5-2l17.4-30.1c1.5-2.6.6-6-2-7.5z"
        fill="#FBBC04"
      />
      <path
        d="M27.1 13.2c-1.5-2.6-4.9-3.5-7.5-2-2.6 1.5-3.5 4.9-2 7.5l17.4 30.1c1.5 2.6 4.9 3.5 7.5 2 2.6-1.5 3.5-4.9 2-7.5L27.1 13.2z"
        fill="#4285F4"
      />
      <circle cx="21.5" cy="46.5" r="5.5" fill="#34A853" />
    </svg>
  ),
  heroImage: googleAdsHero,
  heroAlt: 'Google Ads Search Engine Marketing by Maha Digital Hub',
  heroHeadline: 'Right Audience. Higher ROI.',
  heroSubheadline:
    'High-intent Search, Shopping, and YouTube campaigns built by Maha Digital Hub in Hyderabad to capture ready-to-buy customers.',
  overviewParagraphs: [
    'In a competitive digital market, businesses need immediate visibility right when customers are actively searching. Pay-Per-Click (PPC) advertising puts your brand at the top of Google Search, Maps, and Shopping results from day one.',
    'At Maha Digital Hub in Vidyanagar, Hyderabad, our Google Ads specialists build tightly structured campaigns with negative keyword protection, conversion-focused landing pages, and transparent ROI tracking so every rupee works harder.',
  ],
  whatIsHeading: 'What Are PPC Services?',
  whatIsBullets: [
    'Pay-Per-Click (PPC) is a high-intent search advertising strategy.',
    'You pay only when a qualified prospect clicks your ad to call or visit.',
    'Instant top-of-page visibility compared to waiting months for organic rankings.',
    'Ideal for capturing local leads, store visits, and e-commerce purchases.',
  ],
  servicesSectionTitle: 'PPC Services',
  servicesTabs: [
    {
      title: 'Campaign Setup & Management',
      description:
        'Setting up and managing a Google Ads account requires tight ad-group structure, match-type control, and daily bid monitoring. Our team handles everything from initial launch to ongoing optimization.',
      bullets: [
        'Single-intent ad groups with high Quality Score structure',
        'Negative keyword lists to eliminate wasted ad spend',
        'Daily pacing, bid adjustments, and device targeting',
      ],
    },
    {
      title: 'Ad Creation & Optimization',
      description:
        'We write persuasive Responsive Search Ads with high-CTR headlines, clear offers, and callout extensions that outperform competitors on the results page.',
      bullets: [
        'Multiple headline & description variations for A/B testing',
        'Sitelink, callout, structured snippet & call extensions',
        'Continuous CTR and ad-relevance refinement',
      ],
    },
    {
      title: 'Landing Page Optimization',
      description:
        'Sending paid traffic to a slow homepage wastes budget. We align your landing page headline, speed, and WhatsApp/lead form with the exact search query.',
      bullets: [
        'Message-matched hero copy for higher Quality Score',
        'Mobile-first fast loading with click-to-call & WhatsApp',
        'Conversion tracking via Google Tag Manager & GA4',
      ],
    },
    {
      title: 'Remarketing Campaigns',
      description:
        'Stay top-of-mind with visitors who browsed your site or services without enquiring yet using targeted Display and YouTube remarketing.',
      bullets: [
        'Custom audience segments based on page depth & intent',
        'Frequency capping to avoid ad fatigue',
        'Dynamic remarketing for e-commerce product viewers',
      ],
    },
    {
      title: 'Shopping Ads',
      description:
        'Showcase your product photos, prices, and store ratings directly at the top of Google Search with optimized Merchant Center feeds.',
      bullets: [
        'Google Merchant Center feed setup & error resolution',
        'Performance Max & Standard Shopping segmentation',
        'ROAS-focused bidding on top-margin SKUs',
      ],
    },
    {
      title: 'Video Advertising',
      description:
        'Reach your local Hyderabad or pan-India audience on YouTube with skippable in-stream and Shorts video ads built for brand recall and leads.',
      bullets: [
        'In-market & custom intent YouTube audience targeting',
        'Hook-first 5-second creative structuring',
        'View-through & assisted conversion reporting',
      ],
    },
    {
      title: 'Keyword Research & Strategy',
      description:
        'We uncover high-buying-intent local and commercial keywords while filtering out low-value informational searches.',
      bullets: [
        'Commercial vs. informational search intent mapping',
        'Competitor keyword gap & CPC benchmarking',
        'Ongoing search term mining every week',
      ],
    },
    {
      title: 'Analytics & Reporting',
      description:
        'Know exactly how many phone calls, WhatsApp clicks, and form leads your campaigns generate with clear weekly and monthly reports.',
      bullets: [
        'GA4, Google Ads Conversion & Call tracking setup',
        'Cost-per-lead (CPL) & ROAS breakdown',
        'Actionable next-month scaling roadmap',
      ],
    },
    {
      title: 'Bidding Strategies & Management',
      description:
        'From Manual CPC for early control to Maximize Conversions and Target CPA once data matures, we pick the right bid strategy for your budget.',
      bullets: [
        'Smart bidding calibration with clean conversion signals',
        'Ad scheduling around peak business call hours',
        'Geographic bid modifiers for high-converting pin codes',
      ],
    },
  ],
  processSteps: [
    {
      icon: FileText,
      title: 'PPC Audit',
      description:
        'We audit your existing Google Ads account, landing pages, and conversion tracking to spot wasted spend and quick-win opportunities.',
    },
    {
      icon: Search,
      title: 'Keyword Research',
      description:
        'We conduct deep keyword research to target high-intent terms that balance search volume, CPC competition, and buyer readiness.',
    },
    {
      icon: Target,
      title: 'Campaign Setup',
      description:
        'We structure tightly themed ad groups, set geographic radiuses around Hyderabad or pan-India, and configure negative keywords.',
    },
    {
      icon: Sparkles,
      title: 'Ad Creation',
      description:
        'We craft compelling ad copy, sitelinks, and call extensions aligned with your landing page for maximum Quality Score.',
    },
    {
      icon: TrendingUp,
      title: 'Optimization',
      description:
        'We continuously refine bids, pause underperforming search terms, and test new ad variations to lower your cost per lead.',
    },
    {
      icon: BarChart3,
      title: 'Reporting & Analysis',
      description:
        'We provide transparent reports covering impressions, clicks, calls, form leads, and ROI so you always know your return.',
    },
  ],
  featureCards: [
    {
      title: 'Geo-Targeting',
      description:
        'Deliver ads to users in exact Hyderabad neighborhoods, pin codes, or pan-India cities so local businesses attract nearby walk-ins and calls.',
    },
    {
      title: 'Ad Extensions',
      description:
        'Expand your search footprint with call, location, sitelink, and price extensions that boost visibility and click-through rate.',
    },
    {
      title: 'Dynamic Search Ads',
      description:
        'Capture long-tail, high-intent searches automatically with dynamically matched headlines and landing URLs from your site.',
    },
    {
      title: 'Competitor Analysis',
      description:
        'Analyze competitor ad copy, offers, and auction insights to position Maha Digital Hub clients ahead in every search.',
    },
    {
      title: 'Conversion Rate Optimization',
      description:
        'Improve the percentage of ad clicks turning into calls and enquiries with faster pages, clear CTAs, and A/B testing.',
    },
    {
      title: 'Enhanced Brand Visibility',
      description:
        'Appear consistently at the top of Search and Display networks so prospects remember and trust your brand before they buy.',
    },
  ],
  caseStudies: [
    {
      industry: 'E-commerce Website',
      resultBadge: '+150% CTR & 2x Online Sales',
      summary:
        'An online D2C brand partnered with Maha Digital Hub to scale product sales. After restructuring their Shopping feed, pruning wasted broad-match keywords, and launching high-intent Search campaigns, their PPC CTR rose by 150% and online sales doubled within six months.',
    },
    {
      industry: 'Local Business',
      resultBadge: '3.2x More Calls in 45 Days',
      summary:
        'A Hyderabad service business needed steady daily phone enquiries. We combined hyper-local radius targeting around Vidyanagar and Banjara Hills with call-only extensions, cutting cost-per-call by 38%.',
    },
    {
      industry: 'B2B Company',
      resultBadge: '42% Lower Cost Per Lead',
      summary:
        'A B2B supplier struggled with irrelevant consumer clicks. By deploying strict phrase/exact match keyword lists and negative filters, we increased qualified quote requests while lowering CPL by 42%.',
    },
    {
      industry: 'Healthcare Provider',
      resultBadge: '2x Daily Patient Bookings',
      summary:
        'For a multi-specialty clinic, we launched treatment-specific Search campaigns paired with click-to-call and WhatsApp booking forms, doubling daily patient appointments in the first month.',
    },
    {
      industry: 'Educational Institution',
      resultBadge: '4.8x Admission ROI',
      summary:
        'During peak admission season, our geo-fenced Search and YouTube campaigns drove high-intent student and parent enquiries directly to counseling teams.',
    },
  ],
  faqs: [
    {
      q: 'What is Google Ads / PPC advertising?',
      a: 'Google Ads is a Pay-Per-Click advertising platform where your business appears at the top of Google Search, Maps, Shopping, and YouTube when potential customers search for your products or services. You only pay when someone clicks your ad.',
    },
    {
      q: 'How much budget do I need to start Google Ads?',
      a: 'Management plans at Maha Digital Hub start from ₹5,000, and your daily Google ad spend can start modestly based on your local Hyderabad or pan-India competition. We recommend a starter budget aligned with your target cost per lead.',
    },
    {
      q: 'How quickly will I start seeing leads or calls?',
      a: 'Unlike SEO which takes months, Google Ads campaigns begin generating impressions, clicks, and phone enquiries within 24 to 48 hours of going live.',
    },
    {
      q: 'Do you set up conversion tracking and WhatsApp/call tracking?',
      a: 'Yes. Every campaign includes Google Tag Manager, GA4, form submission tracking, and click-to-call / WhatsApp event tracking so you see exact lead numbers.',
    },
  ],
};

export default function GoogleAdsPage({ onNavigate }) {
  return <AdsServiceTemplate config={GOOGLE_ADS_CONFIG} onNavigate={onNavigate} />;
}
