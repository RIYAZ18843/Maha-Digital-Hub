import { createElement } from 'react';
import {
  Target,
  Share2,
  Search,
  MapPin,
  Bot,
  CalendarCheck,
  FileText,
  Mail,
  Palette,
  Code2,
  ShoppingBag,
  Layers,
  Award,
  Users,
  BarChart3,
  Sparkles,
  TrendingUp,
  Zap,
  Globe,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Film,
  Briefcase,
} from 'lucide-react';

import paidAdsImg from '../../assets/heroes/india-lead-gen-hero.jpg';
import socialMediaImg from '../../assets/heroes/india-smm-hero.jpg';
import googleAdsImg from '../../assets/heroes/india-seo-hero.jpg';
import gmbProfileImg from '../../assets/heroes/india-seo-hero.jpg';
import videoEditingImg from '../../assets/heroes/india-smm-mgmt-hero.jpg';
import websiteDesignImg from '../../assets/heroes/agency-client-meeting-hero.jpg';
import facebookAdsImg from '../../assets/heroes/india-meta-ads-hero.jpg';
import videoEditingSuiteImg from '../../assets/heroes/india-video-editing-hero.jpg';
import contentStrategyImg from '../../assets/heroes/india-content-hero.jpg';
import linkedinExecImg from '../../assets/heroes/india-linkedin-hero.jpg';

const makeHeroLogo = (Icon, gradientClass) =>
  createElement(
    'div',
    {
      className: `flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${gradientClass} text-white shadow-inner`,
    },
    createElement(Icon, { className: 'h-7 w-7' })
  );

const buildSteps = (items) =>
  items.map(([icon, title, description]) => ({ icon, title, description }));

export const SERVICE_PAGES_BY_PATH = {
  '/services/lead-generation': {
    title: 'Best Lead Generation Company in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Lead Generation',
    heroLogo: makeHeroLogo(Target, 'from-emerald-400 to-cyan-500'),
    heroImage: paidAdsImg,
    heroAlt: 'Best Lead Generation Company in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best Lead Generation Company in Hyderabad.',
    heroSubheadline:
      'Maha Digital Hub is a performance-driven digital marketing agency helping startups, SMEs, and enterprises generate high-quality, sales-ready leads that convert into real revenue.',
    overviewParagraphs: [
      'Unlike generic agencies that focus only on traffic or impressions, Maha Digital Hub follows an intent-driven lead generation approach. Our strategies are designed to attract the right audience, capture genuine interest, and guide prospects through optimized funnels that support higher conversions and long-term customer value.',
      'We align marketing strategies with your business and sales goals from day one. By analyzing audience data, competition, and Hyderabad-specific search behavior, we design customized B2B and B2C campaigns that continuously reduce cost per lead while increasing conversion potential.',
    ],
    whatIsHeading: 'What Makes Maha Digital Hub Different?',
    whatIsBullets: [
      'Results-focused lead generation for both B2B and B2C industries with deep buyer-intent mapping.',
      'Conversion-focused landing pages, sales funnels, and mobile-first UX built for maximum ROI.',
      'Advanced targeting, remarketing funnels, email nurturing, and WhatsApp automation.',
      'Transparent reporting with real-time dashboards, lead source tracking, and measurable CPL.',
    ],
    servicesSectionTitle: 'Our Lead Generation Services in Hyderabad',
    servicesTabs: [
      {
        title: 'Google Ads & PPC Lead Generation',
        description:
          'Capture high-intent prospects actively searching in Hyderabad and across India. We combine Google Search & Call Ads with Google Business Profile and Maps optimization for maximum local visibility.',
        bullets: [
          'Profile setup, verification & category optimization',
          'Keyword-focused business descriptions & Google Maps visibility',
          'High-intent Search & remarketing PPC funnels',
        ],
      },
      {
        title: 'B2B & B2C Lead Generation Expertise',
        description:
          'Connect with decision-makers, CXOs, founders, and local consumers through intent-driven strategies built for both rapid B2C bookings and longer high-value B2B sales cycles.',
        bullets: [
          'LinkedIn lead generation & Sales-Qualified Lead (SQL) optimization',
          'Google Ads & Meta Ads with remarketing funnels',
          'Email automation, lead nurturing & webinar campaigns',
        ],
      },
      {
        title: 'Conversion-Focused Landing Pages & Funnels',
        description:
          'Traffic alone does not guarantee results. Maha Digital Hub builds conversion-optimized landing pages and funnels that turn visitors into qualified enquiries.',
        bullets: [
          'Clear value propositions, strong CTAs & mobile-first fast design',
          'Trust elements including reviews, ratings & client testimonials',
          'A/B testing for headlines, forms & seamless CRM/WhatsApp sync',
        ],
      },
      {
        title: 'Local Lead Generation in Hyderabad',
        description:
          'As a Hyderabad-based agency in Vidyanagar, we understand local search trends and customer behavior to help businesses capture high-intent customers searching nearby.',
        bullets: [
          'Google Business Profile & local keyword targeting',
          'Location-specific ad campaigns & hyper-local radius targeting',
          'City-based & neighborhood landing pages',
        ],
      },
      {
        title: 'Industry-Specific Lead Solutions',
        description:
          'Every industry has unique buyer behavior and competition. We build tailored lead generation engines for IT & Software, Real Estate, Healthcare, Education, Finance, and E-commerce brands.',
        bullets: [
          'IT & Software, Financial & Professional Services SQL funnels',
          'Real Estate, Healthcare & Education local enquiry campaigns',
          'E-commerce & Retail high-ROAS lead & sales funnels',
        ],
      },
      {
        title: 'Transparent Reporting & Tracking',
        description:
          'Complete transparency on every rupee spent. Track exact lead sources, cost per lead, and monthly conversion improvements with actionable recommendations.',
        bullets: [
          'Real-time performance dashboards & lead source tracking',
          'Cost-per-lead (CPL) analysis & conversion rate breakdowns',
          'Monthly performance reports & scaling roadmaps',
        ],
      },
    ],
    processSteps: buildSteps([
      [Search, 'Audience & Competitor Research', 'We analyze buyer intent, competitor funnels, and Hyderabad market behavior before launching a single ad.'],
      [Target, 'Keyword & Intent Analysis', 'We map high-converting commercial keywords and audience segments at the right stage of the buying journey.'],
      [Layers, 'Platform-Specific Campaign Planning', 'Structured campaign architecture across Google Ads, Meta Ads, LinkedIn, and Local SEO.'],
      [Palette, 'Funnel & Landing Page Optimization', 'Mobile-first landing pages with clear CTAs, social proof, and A/B tested enquiry forms.'],
      [Zap, 'Lead Tracking, Nurturing & Automation', 'Instant WhatsApp, email, and CRM routing plus automated follow-up sequences so zero leads go cold.'],
      [TrendingUp, 'Continuous Testing & Optimization', 'Ongoing split testing of headlines, bids, and creatives to improve lead quality while lowering cost per lead.'],
    ]),
    featureCards: [
      { title: 'IT & Software Companies', description: 'B2B SQL funnels, LinkedIn outreach, and demo-booking landing pages built for tech decision-makers.' },
      { title: 'Real Estate & Construction', description: 'Hyper-local Hyderabad targeting and project walkthrough funnels that drive consistent site visits.' },
      { title: 'Healthcare & Medical Services', description: 'Treatment-specific Search & Meta campaigns paired with instant patient call and WhatsApp booking.' },
      { title: 'Education & Training Institutes', description: 'High-intent student counseling and admission lead funnels across Telangana & pan-India.' },
      { title: 'Financial & Professional Services', description: 'Trust-led lead capture with qualifying questions for CA, legal, advisory, and finance firms.' },
      { title: 'E-Commerce & Retail Brands', description: 'Wholesale, bulk-order, and D2C customer acquisition funnels engineered for measurable ROI.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '3.4x Wholesale & D2C Leads', summary: 'Built a dedicated conversion funnel and remarketing system for a D2C & wholesale brand, generating 3.4x more qualified enquiries in 60 days.' },
      { industry: 'Local Business', resultBadge: '220+ Hyderabad Calls/Mo', summary: 'Combined hyper-local Google Call Ads, GMB optimization, and WhatsApp landing pages for a Hyderabad firm, crossing 220+ monthly enquiries.' },
      { industry: 'B2B Company', resultBadge: '40% Lower Cost Per SQL', summary: 'Paired LinkedIn & Google Search campaigns with a 2-step qualifying funnel and email nurturing, reducing cost per Sales-Qualified Lead by 40%.' },
      { industry: 'Healthcare Provider', resultBadge: '2.5x Patient Bookings', summary: 'Launched treatment-specific landing pages with instant WhatsApp scheduling and review trust badges for a multi-specialty clinic.' },
      { industry: 'Educational Institution', resultBadge: '700+ Admission Enquiries', summary: 'Delivered 700+ verified student counseling enquiries during peak intake using city-targeted Meta & Google lead funnels.' },
    ],
    faqs: [
      { q: 'Why choose Maha Digital Hub for Lead Generation Services in Hyderabad?', a: 'We combine local Hyderabad market expertise, intent-driven targeting, conversion-focused landing pages, and transparent CPL reporting so every campaign drives sales-ready leads rather than empty clicks.' },
      { q: 'Do you handle both B2B and B2C lead generation?', a: 'Yes! We run LinkedIn, email nurturing, and SQL funnels for B2B companies as well as Google Search, GMB, Meta Ads, and WhatsApp funnels for B2C local and retail brands.' },
      { q: 'Can leads go directly to our WhatsApp, email, or CRM?', a: 'Yes. We integrate enquiry forms seamlessly with your CRM, Google Sheets, email, and instant WhatsApp alerts.' },
      { q: 'How do I get started with Maha Digital Hub?', a: 'Submit the Enquiry Now form on this page or call/WhatsApp +91 9573636632 to get a tailored lead generation roadmap for your business.' },
    ],
  },

  '/services/social-media-marketing': {
    title: 'Best SMM Company in Hyderabad | Social Media Marketing | Maha Digital Hub',
    badgeLabel: 'Social Media Marketing',
    heroLogo: makeHeroLogo(Share2, 'from-pink-500 to-violet-600'),
    heroImage: socialMediaImg,
    heroAlt: 'Best Social Media Marketing Agency in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best SMM Company in Hyderabad.',
    heroSubheadline:
      'Maha Digital Hub crafts tailored social media strategies that drive engagement, enhance brand visibility, and generate measurable conversions.',
    overviewParagraphs: [
      'Welcome to Maha Digital Hub, the Best Social Media Marketing Agency in Hyderabad. Our experienced social media team excels in creating engaging content, managing campaigns, and analyzing performance so every channel is optimized for real business growth.',
      'Whether your goal is building brand awareness, increasing customer engagement, or driving qualified website traffic and enquiries, we combine creativity, data, and innovation to connect your brand with loyal customers.',
    ],
    whatIsHeading: 'The Significance of Social Media Marketing for Your Company',
    whatIsBullets: [
      'Enhanced Brand Visibility & Competitive Advantage across Facebook, Instagram, LinkedIn & YouTube.',
      'Increased Customer Engagement through active comments, DMs, Reels, and community management.',
      'Improved Website Traffic by promoting high-converting content, offers, and landing pages.',
      'Data-Driven Insights into audience behavior, engagement metrics, and campaign ROI.',
    ],
    servicesSectionTitle: 'Our Social Media Marketing Services',
    servicesTabs: [
      {
        title: 'Social Media Strategy Development',
        description:
          'Creating a robust social media strategy is the foundation of every successful campaign. At Maha Digital Hub, we align with your business objectives, target audience, and competitive landscape to build a tailored growth roadmap.',
        bullets: [
          'Audience persona & competitor landscape mapping',
          'Platform-specific KPIs & monthly content pillars',
          'Alignment with sales & brand positioning goals',
        ],
      },
      {
        title: 'Content Creation & Reels Production',
        description:
          'Our creative team designs visually appealing posts, carousels, and short-form Reels aligned with your brand’s voice and messaging to stop the scroll.',
        bullets: [
          'Thumb-stopping Reels, motion graphics & static posts',
          'Brand-consistent typography, colors & voice',
          'Persuasive captions & researched hashtag sets',
        ],
      },
      {
        title: 'Campaign Execution & Management',
        description:
          'Once content is approved, our team handles everything from optimal-hour scheduling and paid social ads to active community management and performance tracking.',
        bullets: [
          'Consistent publishing across Instagram, Facebook & LinkedIn',
          'Paid social boosting & audience targeting',
          'Active comment & DM community engagement',
        ],
      },
      {
        title: 'Expertise Across All Platforms',
        description:
          'Our expertise spans Instagram, Facebook, LinkedIn, YouTube, and X — crafting customized strategies tailored to how your buyers use each platform.',
        bullets: [
          'Instagram Reels & D2C visual storytelling',
          'LinkedIn B2B authority & lead campaigns',
          'Facebook local reach & WhatsApp routing',
        ],
      },
      {
        title: 'Monitoring & Continuous Optimization',
        description:
          'We continuously monitor campaign performance, engagement trends, and ad metrics to make data-driven adjustments that maximize results.',
        bullets: [
          'Weekly hook-rate, reach & CTR tracking',
          'A/B creative & audience testing',
          'Real-time budget shifts toward top performers',
        ],
      },
      {
        title: 'Reporting & Data-Driven Analysis',
        description:
          'Regular, transparent reports breaking down impressions, engagement, website traffic, and conversion impact with clear recommendations for next month.',
        bullets: [
          'Monthly KPI & ROI breakdown',
          'Audience behavior & format insights',
          'Actionable next-month growth plan',
        ],
      },
    ],
    processSteps: buildSteps([
      [Search, 'Discovery and Research', 'We gather deep insights about your business, target audience, and industry while conducting competitive analysis to spot opportunities.'],
      [Target, 'Strategy Development', 'Based on research, we build a comprehensive social media strategy outlining objectives, tactics, content plans, and KPIs.'],
      [Palette, 'Content Creation', 'Our team crafts visually appealing, engaging graphics, carousels, and Reels aligned with your brand’s voice and messaging.'],
      [Share2, 'Campaign Execution', 'We launch and manage your campaigns — handling post scheduling, paid social ads, and active audience engagement.'],
      [TrendingUp, 'Monitoring and Optimization', 'We continuously monitor performance and make data-driven adjustments to improve reach, engagement, and conversions.'],
      [BarChart3, 'Reporting and Analysis', 'Regular reports break down key metrics, insights, and actionable recommendations for ongoing improvement.'],
    ]),
    featureCards: [
      { title: 'Increased Brand Awareness', description: 'Enhance brand visibility and recognition with consistent, engaging content that reaches larger audiences.' },
      { title: 'Targeted Reach', description: 'Sophisticated demographic, interest, and behavior targeting so the right buyers see your brand.' },
      { title: 'Improved Engagement', description: 'Active community management that builds strong relationships, positive interactions, and brand loyalty.' },
      { title: 'Data-Driven Results', description: 'Advanced analytics track every metric so campaigns deliver measurable business growth.' },
      { title: 'Cost-Effective Solutions', description: 'Competitive pricing and flexible monthly packages designed to deliver maximum value for your budget.' },
      { title: 'Expertise & Innovations', description: 'Stay ahead of algorithm shifts and Reels trends with innovative, results-focused execution.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+150% Traffic & 2x Sales', summary: 'An e-commerce brand partnered with Maha Digital Hub to scale online sales. Through targeted audience campaigns, compelling creatives, and optimized landing funnels, paid traffic jumped 150% and online sales doubled within six months.' },
      { industry: 'Local Business', resultBadge: '140+ Monthly DMs', summary: 'Created hyper-local Hyderabad Reels and community campaigns for a studio, generating 140+ booking DMs per month.' },
      { industry: 'B2B Company', resultBadge: '4x LinkedIn Impressions', summary: 'Transformed a B2B founder’s LinkedIn presence with weekly carousel breakdowns, earning 4x impressions and inbound demo requests.' },
      { industry: 'Healthcare Provider', resultBadge: '50K+ Local Views', summary: 'Produced doctor-led explainer Reels that crossed 50K+ local views and doubled clinic walk-ins.' },
      { industry: 'Educational Institution', resultBadge: '2.9x Student Engagement', summary: 'Launched campus tour Reels and student testimonial series ahead of admissions.' },
    ],
    faqs: [
      { q: 'What makes Maha Digital Hub the best social media marketing agency in Hyderabad?', a: 'We combine deep Hyderabad market understanding, custom platform-specific strategies, in-house creative & Reels production, and transparent ROI-focused analytics.' },
      { q: 'How do you determine the right social media platforms for my business?', a: 'During our Discovery & Research phase, we analyze where your ideal buyers spend time (e.g., Instagram/Facebook for B2C & local brands, LinkedIn for B2B) and focus budget where ROI is highest.' },
      { q: 'Is there a way for social media marketing to boost my website’s SEO?', a: 'Yes! Social media drives qualified referral traffic, increases branded Google searches, and amplifies your content so it earns more visibility and backlinks.' },
      { q: 'What distinguishes sponsored (paid) social media marketing from organic social media?', a: 'Organic social builds long-term community trust through regular posts and Reels, while sponsored/paid social ads use targeted budgets to reach exact demographics, generate instant leads, and scale conversions fast.' },
      { q: 'How are social media marketing strategies evaluated for effectiveness?', a: 'We track reach, engagement rate, website clicks, WhatsApp/DM enquiries, lead quality, and conversion ROI in clear monthly reports.' },
      { q: 'How long does social media marketing take to show results?', a: 'Paid social campaigns can generate clicks and enquiries within days, while organic reach, community trust, and brand authority compound steadily over 30–90 days.' },
    ],
  },

  '/services/seo': {
    title: 'Best SEO Agency in Hyderabad | Search Engine Optimization | Maha Digital Hub',
    badgeLabel: 'SEO',
    heroLogo: makeHeroLogo(Search, 'from-blue-500 to-indigo-600'),
    heroImage: googleAdsImg,
    heroAlt: 'Best SEO Agency in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best SEO Agency in Hyderabad.',
    heroSubheadline:
      'Complete On-Page, Off-Page, Technical, Local SEO, AEO & GEO — built for sustainable Top-1 Google rankings over time.',
    overviewParagraphs: [
      'Welcome to Maha Digital Hub, your trusted partner and the Best SEO Agency in Hyderabad. Our complete SEO plans cover On-Page SEO, Off-Page link building, Technical SEO, Local SEO, AEO (Answer Engine Optimization), and GEO (Generative Engine Optimization) to build a lasting digital asset that brings high-intent traffic month after month.',
      'We set honest expectations from day one: ranking a website at #1 (Top 1) on Google takes dedicated time, consistent optimization, and 100% white-hat authority building. Most businesses see measurable ranking gains in 3–6 months and strong Top-1 competitiveness over 6–12 months — never risky overnight shortcuts.',
    ],
    whatIsHeading: 'Why Ranking #1 Takes Time — And Why All-in-One SEO Wins',
    whatIsBullets: [
      'Months 1–2 (Foundation): Technical audit, Core Web Vitals speed, On-Page fixes, Local GMB & JSON-LD schema.',
      'Months 3–4 (Momentum): Keyword indexing, content clusters, Off-Page backlinks & AEO/GEO entity trust.',
      'Months 5–12 (Page-1 & Top #1 Growth): High-intent commercial keywords climb into Top 3 & #1 spots.',
      '100% White-Hat & Penalty-Safe: Steady, compounding traffic with transparent monthly reports.',
    ],
    servicesSectionTitle: 'All-in-One SEO Services',
    servicesTabs: [
      {
        title: 'On-Page SEO Optimization',
        description:
          'Every service page and blog is structured around high-intent buyer keywords, clear headings, and high-CTR copy so Google and visitors immediately understand your offer.',
        bullets: [
          'Meta titles, meta descriptions & H1–H3 hierarchy',
          'Commercial keyword mapping & internal linking',
          'Image alt-text, clean URL slugs & content readability',
        ],
      },
      {
        title: 'Off-Page SEO & Authority Links',
        description:
          'Google ranks websites that other trusted sites vouch for. We build clean, relevant backlinks and brand mentions that steadily raise your domain authority.',
        bullets: [
          '100% white-hat editorial backlinks & outreach',
          'High-trust Indian business & niche citations',
          'Competitor backlink gap & toxic link monitoring',
        ],
      },
      {
        title: 'Technical SEO & Core Web Vitals',
        description:
          'Eliminate crawl errors, slow scripts, and indexing bottlenecks so Google crawls and ranks your website effortlessly.',
        bullets: [
          'XML sitemap, robots.txt & canonical audits',
          'Core Web Vitals speed & mobile UX improvements',
          'Structured JSON-LD schema & broken-link fixes',
        ],
      },
      {
        title: 'Local SEO & Google Business Profile',
        description:
          'Dominate Google Maps and the Local 3-Pack in Hyderabad so nearby customers find your business first for "near me" searches.',
        bullets: [
          'Google Business Profile setup, categories & weekly posts',
          'Consistent Name, Address & Phone (NAP) citations',
          '5-star review strategy & Hyderabad location pages',
        ],
      },
      {
        title: 'AEO & GEO (AI Search Optimization)',
        description:
          'Future-proof your rankings for Google AI Overviews, ChatGPT, Gemini, and Perplexity by structuring your brand entities and direct-answer Q&A content.',
        bullets: [
          'Answer Engine Optimization (AEO) for featured answers',
          'Generative Engine Optimization (GEO) entity schema',
          'LLM citation & third-party trust signal building',
        ],
      },
      {
        title: 'Realistic #1 Ranking Timeline',
        description:
          'Honest expectations: SEO is a compounding investment, not an overnight trick. We share clear monthly progress from technical fixes to page-one and Top #1 rankings.',
        bullets: [
          'Month 1–2: Technical, On-Page, Local & Schema foundation',
          'Month 3–6: Measurable ranking & organic traffic growth',
          'Month 6–12: Top 3 / #1 authority rankings & steady ROI',
        ],
      },
    ],
    processSteps: buildSteps([
      [FileText, 'Month 1: Full Audit & Competitor Gap', 'We audit technical health, On-Page copy, Off-Page links, Local GMB, and top Hyderabad #1 competitors.'],
      [Code2, 'Month 1–2: Technical, On-Page & Schema', 'We fix Core Web Vitals speed, meta tags, H1–H3 structure, internal links, and JSON-LD AEO/GEO schema.'],
      [MapPin, 'Month 2: Local SEO & Google Maps', 'We optimize your Google Business Profile, Hyderabad local keywords, and directory NAP citations.'],
      [Bot, 'Month 2–4: Content, AEO & GEO Expansion', 'We publish high-intent commercial pages and AI-ready guides targeting buyer search queries.'],
      [Globe, 'Month 3–6: Off-Page Authority Building', 'Consistent white-hat backlinks and brand mentions steadily push competitive keywords toward Page 1 and #1.'],
      [BarChart3, 'Month 6–12: Top #1 Growth & Reporting', 'Monthly Search Console, GA4, and rank tracking reports as your website compounds organic calls and leads.'],
    ]),
    featureCards: [
      { title: 'All 6 SEO Pillars Included', description: 'On-Page, Off-Page, Technical, Local SEO, AEO & GEO unified in one cohesive strategy.' },
      { title: 'Honest #1 Ranking Timeline', description: 'Realistic 3–6 & 6–12 month roadmap — zero fake overnight promises or risky shortcuts.' },
      { title: '100% White-Hat & Safe', description: 'Strict Google-compliant execution that protects your website from algorithm penalties.' },
      { title: 'Google Maps + AI Ready', description: 'Rank in Google Search, Local 3-Pack, AI Overviews, ChatGPT & Gemini together.' },
      { title: 'Transparent Monthly Reports', description: 'Track keyword positions, organic clicks, calls, and conversions every month.' },
      { title: 'Compounding Long-Term ROI', description: 'Unlike ads that stop when paused, top rankings bring free high-intent leads 24/7.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+150% Traffic & 2x Sales', summary: 'An e-commerce business approached Maha Digital Hub to increase online sales. After a comprehensive SEO audit, on-page optimization, content upgrades, and quality backlinks, organic traffic rose 150% and online sales doubled within 6 months.' },
      { industry: 'Local Business', resultBadge: 'Top 3 for 25+ Keywords', summary: 'Built dedicated Hyderabad service area pages and local citations, ranking in the top 3 results for 25+ local commercial terms.' },
      { industry: 'B2B Company', resultBadge: '3.1x Organic Demo Leads', summary: 'Published solution and comparison pillar pages that tripled inbound organic B2B demo requests.' },
      { industry: 'Healthcare Provider', resultBadge: '4x Treatment Page Traffic', summary: 'Structured doctor and treatment pages with medical FAQ schema, quadrupling organic appointment clicks.' },
      { industry: 'Educational Institution', resultBadge: '60K+ Monthly Impressions', summary: 'Optimized course pages for career and admission queries, reaching 60K+ monthly Google impressions.' },
    ],
    faqs: [
      { q: 'Which is the best SEO agency in Hyderabad?', a: 'Maha Digital Hub is trusted by businesses across Hyderabad for 100% white-hat SEO, customized strategies, transparent monthly reporting, and measurable organic lead growth.' },
      { q: 'How are SEO packages structured in Hyderabad?', a: 'Every SEO roadmap is tailored to your business goals, keyword competition, and website size. We share clear deliverables after a free initial website audit.' },
      { q: 'How long does SEO take to work?', a: 'Most businesses see measurable improvements in rankings and organic traffic within 3 to 6 months, with stronger, compounding authority building over 6 to 12 months.' },
      { q: 'Do you provide local SEO for Hyderabad businesses?', a: 'Yes! We pair website SEO with Google Business Profile, Maps visibility, and Hyderabad-specific local keyword optimization.' },
      { q: 'Is your SEO safe and white-hat?', a: '100%. We follow strict Google-compliant white-hat practices and never use risky black-hat shortcuts that could penalize your site.' },
      { q: 'Will I receive regular reports?', a: 'Yes. You receive clear monthly reports tracking keyword rankings, Google Search Console traffic, conversions, and next-step optimizations.' },
    ],
  },

  '/services/local-seo': {
    title: 'Best Local SEO (GMB) Services in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Local SEO (GMB)',
    heroLogo: makeHeroLogo(MapPin, 'from-emerald-500 to-teal-600'),
    heroImage: gmbProfileImg,
    heroAlt: 'Best Local SEO (GMB) Services in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best Local SEO (GMB) Services in Hyderabad.',
    heroSubheadline:
      'Dominate Google Maps 3-Pack and local Hyderabad searches — part of our complete SEO suite covering On-Page, Off-Page, Technical, Local, AEO & GEO.',
    overviewParagraphs: [
      'In today’s competitive online environment, a website alone does not guarantee visibility or growth. Maha Digital Hub’s Local SEO & GMB services integrate with our full SEO stack — On-Page, Off-Page, Technical, Local SEO, AEO, and GEO — to put your brand in front of nearby Hyderabad buyers right when intent is highest.',
      'While Google Business Profile optimizations can lift local calls within 2–4 weeks, ranking your website itself at #1 (Top 1) organically takes steady time and consistent white-hat authority building (typically 3–6 months for page-one momentum and 6–12 months for competitive Top-1 positions).',
    ],
    whatIsHeading: 'Why Local SEO Matters for Your Hyderabad Business',
    whatIsBullets: [
      'Google Maps & Local 3-Pack rankings put your business in front of nearby buyers first.',
      'Strong First Impressions & Higher Conversion Rates from high-intent local searches.',
      'Accurate Address, Phone & NAP consistency across Google and trusted Indian directories.',
      'Scalable Growth across single or multiple Hyderabad localities without losing performance.',
    ],
    servicesSectionTitle: 'Our Local SEO (GMB) Services in Hyderabad',
    servicesTabs: [
      {
        title: 'Google Business Profile Optimization',
        description:
          'Your Google Business Profile plays a central role in driving visibility and performance in local search results. We optimize every aspect of your profile to boost engagement and rankings.',
        bullets: [
          'Profile setup, verification & primary/secondary category tuning',
          'Service optimization & keyword-focused business descriptions',
          'Google Maps visibility enhancement & weekly Google Posts',
        ],
      },
      {
        title: 'Customized Local SEO Solutions',
        description:
          'Every business operates in a unique competitive environment. Whether you operate in a single locality like Vidyanagar or across multiple areas in Hyderabad, we tailor strategies to your target service zones.',
        bullets: [
          'Location-based keyword visibility & neighborhood pages',
          'Competitor local ranking & gap analysis',
          'Scalable multi-area targeting as your business expands',
        ],
      },
      {
        title: 'Reviews & Reputation Management',
        description:
          'Customer reviews are a major local ranking factor and influence buying decisions immediately. We help you build genuine 5-star ratings through ethical review workflows.',
        bullets: [
          'Easy WhatsApp & QR review collection links',
          'Professional owner responses to boost credibility & engagement',
          'Rating & sentiment monitoring across your GMB listing',
        ],
      },
      {
        title: 'Citation Building & NAP Accuracy',
        description:
          'We maintain accurate, consistent Name, Address, and Phone (NAP) details across Google and high-trust local directories to strengthen search engine credibility.',
        bullets: [
          'Duplicate listing cleanup & error resolution',
          'Consistent Hyderabad citations on Justdial, Sulekha, IndiaMART & Bing',
          'Strong local authority signals for organic & map rankings',
        ],
      },
      {
        title: 'Website & Mobile Local UX',
        description:
          'Fast, mobile-friendly, and locally optimized websites keep nearby users engaged and encourage immediate phone calls, directions, and WhatsApp enquiries.',
        bullets: [
          'LocalBusiness JSON-LD schema & embedded Google Maps',
          'Mobile-first speed & one-tap click-to-call / WhatsApp buttons',
          'City-based landing pages built for high-intent conversions',
        ],
      },
      {
        title: 'Calls, Clicks & Map Pack Tracking',
        description:
          'We focus on outcomes that matter — higher local rankings, phone calls, website visits, and direction requests — not vanity metrics.',
        bullets: [
          'Monthly GMB Insights: calls, directions & website clicks',
          'Local keyword & 3-Pack rank tracking across Hyderabad',
          'Transparent ongoing performance reporting',
        ],
      },
    ],
    processSteps: buildSteps([
      [Search, 'Local SEO Audit & Competitor Analysis', 'We audit your Google Business Profile, website local signals, and top Hyderabad competitors to uncover quick wins.'],
      [MapPin, 'Google Business Profile Optimization', 'We verify and optimize categories, services, keyword-rich descriptions, photos, and attributes.'],
      [Target, 'Local Keyword & Location Targeting', 'We map high-intent "near me" and Hyderabad neighborhood keywords to your profile and landing pages.'],
      [Code2, 'Website & Google Maps Optimization', 'We enhance mobile UX, page speed, LocalBusiness schema, and embedded Maps for higher conversions.'],
      [Globe, 'Citation Building & Authority Growth', 'We build consistent NAP citations and ethical 5-star review momentum to strengthen local trust.'],
      [BarChart3, 'Ongoing Monitoring & Reporting', 'Continuous tracking of calls, direction taps, clicks, and rankings for steady, sustainable improvements.'],
    ]),
    featureCards: [
      { title: 'Increased Google Maps Visibility', description: 'Appear prominently on Google Maps and in the Local 3-Pack so nearby customers find you faster.' },
      { title: 'Accurate Address & Contact Info', description: 'Consistent business details across Google and directories improve user trust and search credibility.' },
      { title: 'Higher Ratings That Build Trust', description: 'Strong star ratings influence purchasing decisions through ethical review strategies and active management.' },
      { title: 'Reviews That Drive Conversions', description: 'Generate genuine customer reviews and respond professionally to boost credibility and engagement.' },
      { title: 'More Clicks, Calls & Directions', description: 'Turn local searches into phone calls, website visits, and real walk-in customers.' },
      { title: 'Strong First Impressions', description: 'A polished Google listing and fast mobile site build instant trust the moment buyers find you.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+190% Pickup Orders', summary: 'Optimized a Hyderabad store’s GMB profile and local keywords, growing map direction taps and store pickup orders by 190%.' },
      { industry: 'Local Business', resultBadge: 'Top 3 in 30 Days', summary: 'Took a Hyderabad service provider from #11 to #2 in the Google Maps 3-Pack within 30 days, driving steady daily calls.' },
      { industry: 'B2B Company', resultBadge: '3x Office Walk-Ins', summary: 'Cleaned up 18 inconsistent directory citations for a wholesale supplier, tripling regional walk-in enquiries.' },
      { industry: 'Healthcare Provider', resultBadge: '2x Daily Patient Calls', summary: 'Revamped a diagnostics center’s GMB profile, categories, and review flow, doubling daily patient calls in month one.' },
      { industry: 'Educational Institution', resultBadge: '4.9★ Rating Growth', summary: 'Implemented a student & parent review workflow alongside campus photo updates ahead of admissions.' },
    ],
    faqs: [
      { q: 'What is included in Local SEO / Google Business Profile optimization?', a: 'Our Google My Business Profile setup & optimization covers profile verification, category tuning, local keywords, and citations, with ongoing Local SEO plans tailored to your target Hyderabad areas.' },
      { q: 'Why is Google Business Profile important for Local SEO?', a: 'A fully optimized GMB profile puts your business into Google Maps and the Local 3-Pack, driving direct phone calls, direction taps, and website visits from high-intent local searchers.' },
      { q: 'Can you target multiple areas across Hyderabad?', a: 'Yes! Whether you serve one neighborhood like Vidyanagar or multiple zones across Hyderabad, we build scalable local targeting strategies.' },
      { q: 'How do reviews impact Local SEO rankings?', a: 'Genuine customer reviews and timely owner responses are major local ranking signals that both boost Maps visibility and convince searchers to call you.' },
    ],
  },

  '/services/ai-seo': {
    title: 'AI SEO Expert in Hyderabad | Future-Ready Search Optimization | Maha Digital Hub',
    badgeLabel: 'AI SEO',
    heroLogo: makeHeroLogo(Bot, 'from-violet-500 to-fuchsia-600'),
    heroImage: websiteDesignImg,
    heroAlt: 'AI SEO Expert in Hyderabad — Maha Digital Hub',
    heroHeadline: 'AI SEO Expert in Hyderabad.',
    heroSubheadline:
      'Future-ready AEO & GEO included in our full SEO packages alongside On-Page, Off-Page, Technical & Local SEO for lasting Top-1 search and AI visibility.',
    overviewParagraphs: [
      'Traditional SEO alone is no longer enough. Maha Digital Hub’s AI SEO combines On-Page, Off-Page, Technical, and Local SEO with AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) so your brand earns visibility across Google Search, AI Overviews, ChatGPT, and Gemini.',
      'Just like classic SEO, achieving #1 (Top 1) rankings and trusted AI citations takes real time and consistent white-hat execution. We build compounding authority over 3–6+ months with zero risky shortcuts, ensuring long-term stability.',
    ],
    whatIsHeading: 'What Is AI SEO and Why It Matters Today',
    whatIsBullets: [
      'Understand search intent more accurately using real-time data intelligence.',
      'Create content aligned with how both users and AI search engines think.',
      'Optimize technical SEO performance and entity schema at scale.',
      'Strengthen brand authority across Google, AI Overviews, ChatGPT & Gemini.',
    ],
    servicesSectionTitle: 'Our AI SEO Services in Hyderabad',
    servicesTabs: [
      {
        title: 'AI-Driven Keyword & Intent Research',
        description:
          'We go beyond basic keyword tools. Our AI-assisted research uncovers searches that bring real business value — not just empty traffic.',
        bullets: [
          'High-intent commercial keywords & emerging search trends',
          'Semantic and entity-based ranking opportunities',
          'Long-tail conversational queries that convert',
        ],
      },
      {
        title: 'AI-Powered SEO Framework',
        description:
          'Our customized framework combines automation with expert human decision-making to drive measurable, scalable growth tailored to your industry.',
        bullets: [
          'Search behavior analysis & predictive keyword opportunities',
          'Content quality enhancement & E-E-A-T alignment',
          'Technical SEO precision & long-term organic scalability',
        ],
      },
      {
        title: 'Google AI Overviews & LLM Visibility',
        description:
          'Structure your brand entities, JSON-LD schema, and authoritative answers so AI Overviews, ChatGPT, Gemini, and Perplexity cite your business first.',
        bullets: [
          'Organization, Service & FAQ JSON-LD entity schema',
          'Answer Engine Optimization (AEO) Q&A structuring',
          'Brand consensus & citation building across trusted sources',
        ],
      },
      {
        title: 'Strategy First, Human-Led Execution',
        description:
          'We never blindly rely on AI tools. Expert SEO professionals guide every decision — ensuring accuracy, editorial quality, and 100% Google guideline compliance.',
        bullets: [
          'Human-led editorial review & business logic',
          'Ethical, penalty-safe & future-proof optimization',
          'Focus on enquiries, calls & revenue — not vanity metrics',
        ],
      },
      {
        title: 'Who Can Benefit From AI SEO',
        description:
          'If organic growth is part of your long-term strategy, AI SEO is essential across local, B2B, and e-commerce markets.',
        bullets: [
          'Local businesses in Hyderabad & service-based companies',
          'E-commerce brands, startups & growing enterprises',
          'B2B & professional service providers',
        ],
      },
      {
        title: 'Continuous AI Monitoring & Scaling',
        description:
          'Search engines evolve faster than ever. We track ranking shifts, AI citations, and conversion metrics every month for steady compounding growth.',
        bullets: [
          'Monthly AI visibility & Search Console tracking',
          'Algorithm-shift protection & content refreshes',
          'Continuous testing for higher lead conversions',
        ],
      },
    ],
    processSteps: buildSteps([
      [FileText, 'Website and SEO Performance Audit', 'We audit your current rankings, technical health, crawlability, and entity signals across search engines.'],
      [Bot, 'AI-Driven Keyword and Intent Analysis', 'We uncover high-intent commercial keywords, semantic entities, and emerging trends in your niche.'],
      [Code2, 'Content and Technical Optimization', 'Human-led, AI-supported optimization of page copy, Core Web Vitals speed, and structured JSON-LD schema.'],
      [Globe, 'Authority and Relevance Enhancement', 'We strengthen brand mentions, backlinks, and local Hyderabad signals for lasting search trust.'],
      [TrendingUp, 'Continuous Monitoring and Improvement', 'Ongoing tracking of rankings, AI Overviews, and enquiries — delivering steady growth, not short-term spikes.'],
      [BarChart3, 'Results That Matter', 'Clear monthly reporting focused on enquiries, phone calls, and revenue rather than vanity metrics.'],
    ]),
    featureCards: [
      { title: 'Strategy First, Tools Second', description: 'Every action is guided by SEO strategy, experience, and business logic — never blind automation.' },
      { title: 'Human-Led, AI-Supported SEO', description: 'AI speeds up research while expert professionals drive every decision for accuracy and quality.' },
      { title: 'Industry-Specific Experience', description: 'Tailored AI SEO for Hyderabad local businesses, startups, e-commerce, and B2B brands.' },
      { title: 'Ethical & Future-Proof', description: '100% search-engine compliant methods that keep your website safe from penalties and algorithm shifts.' },
      { title: 'Improved Search & AI Visibility', description: 'Rank higher in traditional Google Search as well as AI Overviews and LLM recommendations.' },
      { title: 'Results That Matter', description: 'Focused on visibility that leads to real enquiries, calls, and revenue — not vanity metrics.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: 'Cited in AI Overviews', summary: 'Added structured product comparisons and FAQ schema, earning citations in Google AI Overviews and boosting organic conversions.' },
      { industry: 'Local Business', resultBadge: 'Top AI & Map Visibility', summary: 'Unified Hyderabad local citations and entity schema so Google AI Overviews and Gemini consistently recommend the brand.' },
      { industry: 'B2B Company', resultBadge: '3x High-Intent Referrals', summary: 'Published deep buyer guides with semantic entity coverage that tripled inbound B2B demo enquiries from search and AI assistants.' },
      { industry: 'Healthcare Provider', resultBadge: 'Featured Treatment Answers', summary: 'Structured doctor-reviewed Q&A pages that earned top AI answer placements for local clinic searches.' },
      { industry: 'Educational Institution', resultBadge: '+85% Branded Searches', summary: 'Built entity authority across course pages, boosting both AI mentions and organic admission enquiries.' },
    ],
    faqs: [
      { q: 'What makes AI SEO different from traditional SEO?', a: 'AI SEO uses artificial intelligence and data intelligence to analyze search behavior, semantic entities, and predictive keyword intent faster — while optimizing for both Google rankings and AI-driven answers.' },
      { q: 'Does Maha Digital Hub use AI tools blindly to write spam content?', a: 'No. We follow a Human-Led, AI-Supported approach: AI accelerates research and analysis, while experienced SEO strategists craft and verify every page for quality and compliance.' },
      { q: 'Who should invest in AI SEO services in Hyderabad?', a: 'Local Hyderabad businesses, service companies, e-commerce brands, startups, and B2B providers looking for sustainable, future-proof organic leads.' },
      { q: 'How do I get started with AI SEO at Maha Digital Hub?', a: 'Submit the Enquiry Now form on this page or call/WhatsApp +91 9573636632 for a free AI SEO audit and roadmap.' },
    ],
  },

  '/services/social-media-management': {
    title: 'Best Social Media Management Services in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Social Media Management',
    heroLogo: makeHeroLogo(CalendarCheck, 'from-indigo-500 to-purple-600'),
    heroImage: videoEditingImg,
    heroAlt: 'Best Social Media Management Services in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best Social Media Management Services in Hyderabad.',
    heroSubheadline:
      'Maha Digital Hub blends creativity, data-driven insights, and consistent optimization — including 20 posts, 5 AI videos & direct shoot/editing support every month.',
    overviewParagraphs: [
      'Frequent posting alone is not enough for efficient social media management. It takes a well-thought-out strategy, consistent monitoring, and continuous optimization. At Maha Digital Hub, we provide top-notch Social Media Management Services in Hyderabad tailored to startups, SMEs, and established enterprises.',
      'From in-depth brand analysis, content creation, and scheduled publishing to active engagement tracking and performance reporting, our team handles every aspect of your Instagram, Facebook, LinkedIn, and YouTube presence.',
    ],
    whatIsHeading: 'Why Social Media Management Matters in Hyderabad',
    whatIsBullets: [
      'Building & Strengthening Your Brand with consistent, engaging content and clear brand voice.',
      'Increasing Audience Engagement through active replies, community care, and personalized content.',
      'Driving Website Traffic & Conversions with compelling CTAs, offers, and targeted social campaigns.',
      'Staying Ahead of Competitors via competitor monitoring, trend tracking, and data-backed adjustments.',
    ],
    servicesSectionTitle: 'Our Approach to Social Media Management',
    servicesTabs: [
      {
        title: 'In-Depth Brand Analysis',
        description:
          'Before creating a social media strategy, we conduct an in-depth analysis of your brand — understanding your values, target audience, business goals, and Hyderabad competitors.',
        bullets: [
          'Brand positioning, voice & USP discovery',
          'Audience demographics, interests & local behavior',
          'Competitor content & engagement benchmarking',
        ],
      },
      {
        title: 'Content Creation & Monthly Calendar',
        description:
          'Our monthly retainer includes 20 custom-designed posts, 5 AI videos, and direct shoot & editing support so your feed stays active, polished, and persuasive.',
        bullets: [
          '20 custom branded graphics & carousels every month',
          '5 AI videos + direct shoot & Reels editing',
          'Advance monthly calendar for quick client approval',
        ],
      },
      {
        title: 'Targeted Audience Engagement',
        description:
          'Social media is a primary channel for customer service and relationship building. We keep your channels active and responsive to foster loyalty and repeat business.',
        bullets: [
          'Timely replies to comments, DMs & buyer queries',
          'Demographic, interest & Hyderabad location targeting',
          'Community engagement that drives word-of-mouth referrals',
        ],
      },
      {
        title: 'Website Traffic & Conversion Focus',
        description:
          'We optimize every post, story, and bio link with compelling calls-to-action and targeted campaigns to direct high-intent users straight to your website or WhatsApp.',
        bullets: [
          'Hook-first captions with clear WhatsApp & web CTAs',
          'Bio & highlight optimization for instant enquiries',
          'Optional Meta Ads pairing for amplified reach',
        ],
      },
      {
        title: 'Insightful Analytics & Reporting',
        description:
          'Comprehensive analytics and transparent communication at every stage — helping you understand campaign impact and spot new growth opportunities.',
        bullets: [
          'Monthly reach, engagement, clicks & conversion metrics',
          'Top-performing content format breakdowns',
          'Clear optimization roadmap for the next month',
        ],
      },
      {
        title: 'Full-Service Digital Alignment',
        description:
          'As a full-service digital marketing agency in Hyderabad, Maha Digital Hub aligns your social media management with SEO, Google Ads, Meta Ads, and email campaigns.',
        bullets: [
          'Cohesive messaging across organic social & paid ads',
          'Consistent brand aesthetic across site & social',
          'Flexible packages tailored to your industry',
        ],
      },
    ],
    processSteps: buildSteps([
      [Search, 'In-Depth Brand Analysis', 'We study your brand values, target audience, goals, and competitors before crafting your social roadmap.'],
      [Sparkles, 'Enhanced Brand Awareness', 'We develop strategies highlighting your USPs so your brand stands out and earns attention across Hyderabad.'],
      [Target, 'Targeted Audience Engagement', 'We reach specific demographics by interests, location, and behavior while fostering active customer conversations.'],
      [CheckCircle2, 'Improved Customer Service', 'Timely responses to customer queries and feedback build strong trust and turn followers into loyal advocates.'],
      [TrendingUp, 'Increased Website Traffic', 'Engaging posts, compelling CTAs, and targeted campaigns direct qualified visitors straight to your website and WhatsApp.'],
      [BarChart3, 'Insightful Analytics & Loyalty', 'Regular performance reports and personalized engagement strengthen customer retention and repeat business.'],
    ]),
    featureCards: [
      { title: 'Expertise & Experience', description: 'Experienced social media strategists staying ahead of the latest Reels trends, tools, and best practices.' },
      { title: 'Customized Solutions', description: 'Tailored strategies built around your specific industry, audience, and Hyderabad or pan-India goals.' },
      { title: 'Data-Driven Approach', description: 'Every creative and scheduling decision is backed by performance tracking and audience analytics.' },
      { title: 'Focus on Results', description: 'Committed to tangible business outcomes — from brand visibility and engagement to real conversions.' },
      { title: 'Comprehensive Services', description: 'Seamless alignment with SEO, PPC, content marketing, and email campaigns under one roof.' },
      { title: 'Transparent Communication', description: 'Open updates at every stage with clear insights into your monthly performance metrics.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+200% Engagement & +120% Sales', summary: 'An e-commerce brand partnered with Maha Digital Hub to enhance their social presence and drive sales. With targeted content creation, influencer collaborations, and paid ads, they achieved a 200% jump in engagement, 150% more website traffic, and 120% higher online sales.' },
      { industry: 'Local Business', resultBadge: '2x Walk-In Recognition', summary: 'Managed weekly festival offers, 20 custom posts, and Reels for a Hyderabad store, doubling local brand recall.' },
      { industry: 'B2B Company', resultBadge: 'Steady LinkedIn Authority', summary: 'Maintained 3x/week authoritative LinkedIn & Instagram posts for an industrial supplier, driving inbound enquiries.' },
      { industry: 'Healthcare Provider', resultBadge: 'Active Patient Trust', summary: 'Published regular health tips, doctor intros, and clinic updates that boosted patient confidence and bookings.' },
      { industry: 'Educational Institution', resultBadge: '3x Story & Reels Views', summary: 'Kept parents and students engaged year-round with event recaps, student stories, and admission reminders.' },
    ],
    faqs: [
      { q: 'What is Social Media Management?', a: 'Social Media Management is the end-to-end planning, creation, scheduling, community engagement, monitoring, and analytics optimization of your brand’s social media channels to grow awareness and conversions.' },
      { q: 'Why is Social Media Management important for my business in Hyderabad?', a: 'It keeps your brand active and visible to local Hyderabad buyers, builds trust through consistent content and timely replies, and turns followers into website visitors, calls, and walk-in customers.' },
      { q: 'What platforms do you manage for Social Media?', a: 'We manage Instagram, Facebook, LinkedIn, YouTube, and X/Pinterest depending on where your target audience is most active.' },
      { q: 'How do you measure the success of social media campaigns?', a: 'We track reach, engagement rate, follower growth, website clicks, DM/WhatsApp enquiries, and sales conversions in clear monthly reports.' },
      { q: 'Can Social Media Management improve my sales?', a: 'Yes! By combining consistent branded content (20 posts + 5 AI videos/month), strong CTAs, and optional targeted Meta Ads, social media directly drives qualified enquiries and online sales.' },
    ],
  },

  '/services/content-marketing': {
    title: 'Best Content Marketing Services in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Content Marketing',
    heroLogo: makeHeroLogo(FileText, 'from-amber-500 to-orange-600'),
    heroImage: contentStrategyImg,
    heroAlt: 'Best Content Marketing Services in Hyderabad — Maha Digital Hub',
    heroHeadline: 'Best Content Marketing Services in Hyderabad.',
    heroSubheadline:
      'From SEO blogs and website copy to social media posts, infographics, and video scripts — Maha Digital Hub crafts smart content that elevates your brand and drives ROI.',
    overviewParagraphs: [
      'In today’s digital world, quality content is king. Your website copy, social media posts, blogs, and video scripts should actively enhance your brand value. At Maha Digital Hub, our in-house content strategists and writers craft compelling, relevant messaging that captivates your target audience and drives measurable business results.',
      'Unlike agencies that outsource to uncertified freelancers, Maha Digital Hub has a dedicated in-house team in Hyderabad who meet directly with you to understand buyer behavior, build a robust content strategy, and deliver Smart Content — informative, creative, shareable, and packed with clear CTAs.',
    ],
    whatIsHeading: 'What Is Content Marketing & Smart Content?',
    whatIsBullets: [
      'Strategic creation of valuable, relevant, and consistent content to attract and retain your target audience.',
      'Covers blogs, website copy, video scripts, social media posts, infographics, and webinars.',
      'Smart Content philosophy: informative, creative, highly shareable, and built with clear CTAs for ROI.',
      'Establishes thought leadership, drives organic traffic, and fuels your SEO and social campaigns.',
    ],
    servicesSectionTitle: 'Our Content Marketing Services in Hyderabad',
    servicesTabs: [
      {
        title: 'Robust Content Strategy',
        description:
          'We combine a data-backed content strategy with skilled professionals who understand typical buyer behavior — aligning every topic with your business and sales goals.',
        bullets: [
          'In-house strategists who meet directly with your team',
          'Buyer-journey topic mapping & editorial calendars',
          'Zero uncertified outsourcing — 100% in-house quality',
        ],
      },
      {
        title: 'SEO Blogs & Website Copywriting',
        description:
          'Persuasive, search-engine-friendly website pages and in-depth blog articles engineered to rank on Google and turn readers into enquiries.',
        bullets: [
          'High-intent commercial & informational keyword integration',
          'Clean H1–H3 structure, internal links & readability',
          'Conversion-focused headlines & clear CTAs',
        ],
      },
      {
        title: 'Smart Content & Infographics',
        description:
          'We believe Smart Content leads to Smart Business — informative, creative, shareable infographics and visual posts that entice your audience effortlessly.',
        bullets: [
          'Custom-designed infographics & data visuals',
          'High-shareability educational carousels',
          'Built-in calls-to-action for direct lead generation',
        ],
      },
      {
        title: 'Video & Reels Scriptwriting',
        description:
          'Hook-first scripts for Instagram Reels, YouTube videos, AI spokesperson clips, and explainer ads that hold viewer attention.',
        bullets: [
          '3-second attention hooks & conversational pacing',
          'Product demo, founder & testimonial scripts',
          'Clear WhatsApp & website closing CTAs',
        ],
      },
      {
        title: 'Social Media & Campaign Copy',
        description:
          'Cohesive captions, ad copy variations, and email newsletters that keep your brand voice unmistakable across every channel.',
        bullets: [
          'Instagram, Facebook & LinkedIn post copy',
          'High-CTR Google & Meta Ads copy variations',
          'Email drip & nurture campaign writing',
        ],
      },
      {
        title: 'Content Audits & Performance',
        description:
          'We track how every blog, landing page, and creative performs — refreshing older pages and doubling down on formats that convert.',
        bullets: [
          'Traffic, engagement & conversion attribution',
          'Existing website content refresh & optimization',
          'Monthly content calendar & ROI reporting',
        ],
      },
    ],
    processSteps: buildSteps([
      [FileText, 'Content & Audience Audit', 'We analyze your existing website copy, blogs, competitors, and buyer questions to uncover high-impact gaps.'],
      [Search, 'Keyword & Topic Research', 'In-depth research to find high-value, intent-driven keywords and topics that bring relevant visitors.'],
      [Sparkles, 'Content Strategy & Calendar', 'We build a structured monthly content calendar covering blogs, web pages, infographics, and video scripts.'],
      [Palette, 'Smart Content & Design Creation', 'Our in-house writers and designers craft informative, creative, shareable content aligned with your brand voice.'],
      [TrendingUp, 'Publishing & Optimization', 'We optimize headings, SEO metadata, internal links, and CTAs while testing variations for higher engagement.'],
      [BarChart3, 'Reporting & Analysis', 'Transparent reports covering impressions, clicks, organic traffic, and conversions so you can measure exact ROI.'],
    ]),
    featureCards: [
      { title: 'Dedicated In-House Team', description: 'Direct collaboration with skilled Hyderabad strategists and writers — never uncertified outsourcing.' },
      { title: 'Smart Content = Smart Business', description: 'Informative, creative, shareable content engineered with clear CTAs to drive real ROI.' },
      { title: 'SEO-Friendly Architecture', description: 'Every blog and web page is structured for Google rankings, readability, and AI search.' },
      { title: 'Creative Infographics & Visuals', description: 'Eye-catching visual storytelling that simplifies complex ideas and earns shares.' },
      { title: 'Multi-Format Coverage', description: 'Blogs, web copy, social posts, video scripts, infographics, and case studies under one roof.' },
      { title: 'Consistent Content Calendar', description: 'Organized monthly delivery so your brand stays active and authoritative year-round.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '2.8x Blog-to-Cart Traffic', summary: 'Created buying guides, infographics, and product explainers that drove 2.8x more organic shoppers to product pages.' },
      { industry: 'Local Business', resultBadge: '+45% Landing Conversion', summary: 'Rewrote service page copy with clearer local Hyderabad proof and strong CTAs, lifting enquiry rates by 45%.' },
      { industry: 'B2B Company', resultBadge: '12 Enterprise Case Studies', summary: 'Produced detailed client ROI case studies and whitepapers that shortened the B2B sales cycle.' },
      { industry: 'Healthcare Provider', resultBadge: 'Top-Ranking Patient Guides', summary: 'Published easy-to-read procedure FAQs and infographics that built patient trust and organic bookings.' },
      { industry: 'Educational Institution', resultBadge: '3x Organic Course Leads', summary: 'Crafted career-outcome articles and syllabus breakdowns that tripled organic admission enquiries.' },
    ],
    faqs: [
      { q: 'Do you offer SEO-friendly content?', a: 'Yes! Every blog, landing page, and website copy we write is keyword-researched, structured with proper H1–H3 headings, and optimized for Google rankings and conversions.' },
      { q: 'What types of content do you create?', a: 'We create SEO blog articles, website & landing page copy, social media posts, infographics, Reels/video scripts, email newsletters, and case studies.' },
      { q: 'What industries do you serve?', a: 'We serve healthcare, real estate, education & coaching, e-commerce, IT & SaaS, financial services, hospitality, and local Hyderabad businesses.' },
      { q: 'Will I get a content calendar?', a: 'Yes. Every content marketing engagement includes a structured monthly content calendar for clear planning and advance approval.' },
      { q: 'How do I get started with your content marketing services?', a: 'Simply fill out the Enquiry Now form on this page or call/WhatsApp +91 9573636632 to schedule a free strategy call with Maha Digital Hub.' },
    ],
  },

  '/services/email-marketing': {
    title: 'Email Marketing Agency in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Email Marketing',
    heroLogo: makeHeroLogo(Mail, 'from-sky-500 to-blue-600'),
    heroImage: paidAdsImg,
    heroAlt: 'Email Marketing and Automation by Maha Digital Hub',
    heroHeadline: 'Own Your Audience. Automate Repeat Sales.',
    heroSubheadline:
      'High-deliverability newsletters, drip sequences, and abandoned-cart automations by Maha Digital Hub that turn subscribers into repeat buyers.',
    overviewParagraphs: [
      'Social algorithms change overnight, but your email list is an audience you own 100%. Maha Digital Hub builds automated email flows and clean, mobile-friendly campaigns that nurture leads and recover lost sales on autopilot.',
      'From welcome sequences and festival promotions to D2C cart recovery, we help you drive high-ROI repeat revenue without sounding spammy.',
    ],
    whatIsHeading: 'What Is Email Marketing?',
    whatIsBullets: [
      'Direct, owned communication with prospects and past buyers.',
      'Automated welcome, lead-nurture, and cart-recovery sequences.',
      'Clean responsive HTML templates with strong inbox deliverability.',
      'One of the highest-ROI digital channels for retention and repeat orders.',
    ],
    servicesSectionTitle: 'Email Marketing Services',
    servicesTabs: [
      { title: 'Automated Drip Flows', description: 'Welcome series, lead-nurture sequences, and post-purchase onboarding that run 24/7.', bullets: ['Lead magnet & enquiry follow-up flows', 'Abandoned cart & checkout recovery', 'Win-back campaigns for dormant buyers'] },
      { title: 'Campaign & Newsletter Design', description: 'Clean, mobile-first HTML email templates that match your brand and render crisp in Gmail & Apple Mail.', bullets: ['Custom branded email layouts', 'High-CTR subject lines & preview text', 'Clear single-focus CTA buttons'] },
      { title: 'List Segmentation & Hygiene', description: 'Send the right offer to the right buyer segment while keeping bounce and spam rates near zero.', bullets: ['Tagging by purchase, city & interest', 'Inactive subscriber sunsetting', 'Higher open & click rates'] },
      { title: 'Deliverability & Domain Auth', description: 'Configure SPF, DKIM, and DMARC records properly so your emails land in the Primary inbox, not Spam.', bullets: ['SPF, DKIM & DMARC DNS setup', 'Sender reputation monitoring', 'Clean plain-text + HTML balance'] },
      { title: 'A/B Subject & Offer Testing', description: 'Test subject lines, send times, and discount vs. value angles to maximize revenue per email.', bullets: ['Open-rate & click-rate optimization', 'Peak Indian timezone scheduling', 'Offer urgency & social proof testing'] },
      { title: 'Revenue & Click Analytics', description: 'Track opens, clicks, unsubscribes, and attributed sales from every campaign and flow.', bullets: ['Flow-by-flow conversion tracking', 'List growth rate monitoring', 'Monthly retention ROI summary'] },
    ],
    processSteps: buildSteps([
      [FileText, 'List & Platform Audit', 'We audit your email platform, subscriber list health, and domain authentication.'],
      [ShieldCheck, 'SPF/DKIM/DMARC Setup', 'We secure your sending domain so emails land in Primary inboxes.'],
      [Palette, 'Template & Flow Design', 'We design branded templates and map welcome, nurture, and recovery flows.'],
      [Sparkles, 'Copywriting & Triggers', 'Persuasive email copy and behavior-based automation rules go live.'],
      [TrendingUp, 'A/B Split Testing', 'Continuous testing of subject lines, layouts, and send windows.'],
      [BarChart3, 'Retention Reporting', 'Monthly reporting on open rates, CTR, and repeat revenue generated.'],
    ]),
    featureCards: [
      { title: '24/7 Automated Flows', description: 'Nurture leads and recover carts automatically while you focus on operations.' },
      { title: 'Primary Inbox Delivery', description: 'Proper SPF, DKIM, and DMARC setup keeps you out of spam folders.' },
      { title: 'Mobile-First Templates', description: 'Emails that look sharp and tap easily on every smartphone.' },
      { title: 'Smart Segmentation', description: 'Tailored messages for new leads, VIP buyers, and dormant contacts.' },
      { title: 'Zero Owned-Audience Risk', description: 'Never lose access to your customer list due to social algorithm shifts.' },
      { title: 'High Retention ROI', description: 'Turn one-time buyers into loyal repeat customers at minimal cost.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+28% Repeat Revenue', summary: 'Built welcome, browse-abandon, and cart-recovery flows for a D2C store, adding 28% in automated repeat revenue.' },
      { industry: 'Local Business', resultBadge: '42% Open Rate', summary: 'Launched monthly VIP offer newsletters for a Hyderabad studio, maintaining a 42% average open rate.' },
      { industry: 'B2B Company', resultBadge: '2.4x Demo Show-Up Rate', summary: 'Automated pre-call reminder and case-study nurture emails, cutting demo no-shows significantly.' },
      { industry: 'Healthcare Provider', resultBadge: 'Automated Recall Visits', summary: 'Set up 6-month checkup reminder emails that boosted returning patient appointments.' },
      { industry: 'Educational Institution', resultBadge: '3x Brochure-to-Apply', summary: 'Built a 7-day automated admission nurture sequence for brochure downloaders.' },
    ],
    faqs: [
      { q: 'Which email platforms do you work with?', a: 'We work with Mailchimp, Brevo (Sendinblue), Klaviyo, HubSpot, Zoho Campaigns, and Resend.' },
      { q: 'Will you set up SPF, DKIM, and DMARC for us?', a: 'Yes, proper DNS authentication is included so your campaigns achieve strong inbox placement.' },
      { q: 'Do you write the email copy and design the templates?', a: 'Yes, both persuasive copywriting and responsive branded email design are included.' },
      { q: 'Can you connect email capture to our website forms?', a: 'Yes, every website or landing page form can sync automatically to your email lists and flows.' },
    ],
  },

  '/services/web-designing': {
    title: 'Web Designing Agency in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Web Designing',
    heroLogo: makeHeroLogo(Palette, 'from-pink-500 to-indigo-600'),
    heroImage: websiteDesignImg,
    heroAlt: 'Custom Web Designing by Maha Digital Hub',
    heroHeadline: 'Bespoke Designs. Built to Convert.',
    heroSubheadline:
      'Custom, mobile-first UI/UX and website designs by Maha Digital Hub that elevate your brand and turn visitors into customers.',
    overviewParagraphs: [
      'Visitors judge your business credibility within 3 seconds of opening your website. Cookie-cutter templates make you blend in — custom UI/UX design from Maha Digital Hub makes your brand unforgettable.',
      'We craft clean visual hierarchies, responsive layouts, and intuitive user journeys tailored to Indian and global audiences.',
    ],
    whatIsHeading: 'What Is Custom Web Designing?',
    whatIsBullets: [
      'Bespoke Figma UI/UX crafted around your brand identity — never recycled templates.',
      'Mobile-first responsive layouts tested across phones, tablets, and desktops.',
      'Clear conversion hierarchy with strategic call, WhatsApp & enquiry CTAs.',
      'Modern typography, micro-interactions, and accessible contrast.',
    ],
    servicesSectionTitle: 'Web Designing Services',
    servicesTabs: [
      { title: 'Custom Business Website UI', description: 'Modern corporate, agency, and service websites designed to establish instant authority.', bullets: ['Clean layout & visual hierarchy', 'Brand-matched color & typography system', 'Trust badges, testimonials & pricing blocks'] },
      { title: 'Mobile-First Responsive Design', description: 'Over 80% of Indian web traffic is mobile. Every screen is designed thumb-first for effortless browsing.', bullets: ['Zero horizontal overflow at 360px+', 'Tap-friendly buttons & sticky call/WhatsApp', 'Fast-rendering visual assets'] },
      { title: 'Landing Page UI/UX', description: 'High-converting campaign pages designed specifically for Google Ads and Meta Ads traffic.', bullets: ['Message-matched hero sections', 'Distraction-free enquiry flows', 'Social proof & FAQ clarity'] },
      { title: 'UI/UX Redesign & Refresh', description: 'Transform dated, cluttered websites into crisp, modern digital experiences.', bullets: ['UX friction & drop-off audit', 'Modern component system upgrade', 'Preserved SEO URLs & content'] },
      { title: 'Interactive Prototypes', description: 'Preview layout, spacing, and user flows before full development begins.', bullets: ['Clickable page flow previews', 'Clear section-by-section sign-off', 'Developer-ready design tokens'] },
      { title: 'Brand-Consistent Design Systems', description: 'Reusable buttons, cards, and form styles so your site stays cohesive as you add new pages.', bullets: ['Consistent spacing & border radii', 'Hover & focus state polish', 'Scalable component library'] },
    ],
    processSteps: buildSteps([
      [FileText, 'Discovery & Brand Brief', 'We understand your audience, competitors, and visual preferences.'],
      [Layers, 'Wireframing & Structure', 'We map out each page’s sections, user flow, and conversion goals.'],
      [Palette, 'Visual UI Design', 'We craft high-craft layouts, typography, icons, and custom graphics.'],
      [Smartphone, 'Responsive Adaptation', 'We fine-tune layouts for mobile, tablet, and widescreen desktops.'],
      [CheckCircle2, 'Review & Refinement', 'Collaborative feedback round to polish every pixel and CTA.'],
      [Code2, 'Production Handoff', 'Seamless transition into fast, clean front-end code.'],
    ]),
    featureCards: [
      { title: 'Zero Recycled Templates', description: '100% custom-crafted around your brand positioning and goals.' },
      { title: 'Mobile-First Precision', description: 'Looks and feels effortless on every smartphone and desktop screen.' },
      { title: 'Conversion-Led Layout', description: 'Every section guides visitors naturally toward contacting you.' },
      { title: 'Modern Micro-Interactions', description: 'Subtle hover states and smooth transitions that feel premium.' },
      { title: 'Accessible Typography', description: 'Crisp font pairing and high-contrast readability.' },
      { title: 'SEO & WhatsApp Ready', description: 'Built-in on-page SEO foundation and direct WhatsApp enquiry flows.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+58% Mobile Checkout', summary: 'Redesigned product cards and mobile cart drawer, lifting mobile checkout completion by 58%.' },
      { industry: 'Local Business', resultBadge: '2.4x Enquiry Rate', summary: 'Replaced a dated 2018 site with a clean mobile-first design, more than doubling daily enquiries.' },
      { industry: 'B2B Company', resultBadge: 'Enterprise Brand Lift', summary: 'Designed a modern B2B showcase that helped win higher-ticket corporate contracts.' },
      { industry: 'Healthcare Provider', resultBadge: 'Clear Patient Journey', summary: 'Simplified doctor profiles and appointment booking into a 2-tap mobile experience.' },
      { industry: 'Educational Institution', resultBadge: '+70% Brochure Downloads', summary: 'Reorganized course pages with clear fee/career cards, boosting brochure downloads by 70%.' },
    ],
    faqs: [
      { q: 'What is included in a custom website design?', a: 'Every custom website includes mobile-first responsive UI design, on-page SEO basics, fast loading speed, and WhatsApp/lead form integration.' },
      { q: 'Will my website work well on mobile phones?', a: 'Yes, every website we design is mobile-first and tested across mobile, tablet, and desktop viewports.' },
      { q: 'Can you redesign my existing slow or outdated website?', a: 'Yes! We can modernize your entire visual design while keeping your domain and business info intact.' },
      { q: 'How long does it take to design and launch?', a: 'Standard business websites launch in 7–14 days depending on page count and content readiness.' },
    ],
  },

  '/services/web-development': {
    title: 'Web Development Agency in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Web Development',
    heroLogo: makeHeroLogo(Code2, 'from-indigo-600 to-blue-600'),
    heroImage: websiteDesignImg,
    heroAlt: 'Full-Stack Web Development by Maha Digital Hub',
    heroHeadline: 'Clean Code. Blazing-Fast Performance.',
    heroSubheadline:
      'Production-grade React, Next.js, and full-stack web applications engineered by Maha Digital Hub for speed, security, and 100% ownership.',
    overviewParagraphs: [
      'A beautiful design still fails if the site takes 6 seconds to load or breaks on real devices. Maha Digital Hub writes clean, modern React, Next.js, and Node/API code built for sub-second speed and rock-solid reliability.',
      'Unlike agencies that lock you into bloated plugins, we deliver clean, maintainable codebases with SSL security, SEO structure, and full ownership.',
    ],
    whatIsHeading: 'What Is Web Development?',
    whatIsBullets: [
      'Clean, modern front-end & full-stack engineering (React, Next.js, Node, APIs).',
      '99/100 Core Web Vitals performance and edge-cached fast loading.',
      'HTTPS SSL security, sanitized forms, and reliable hosting setup.',
      '100% code & domain ownership with ongoing maintenance support.',
    ],
    servicesSectionTitle: 'Web Development Services',
    servicesTabs: [
      { title: 'React & Next.js Websites', description: 'Ultra-fast, SEO-friendly marketing websites and web apps built on modern JavaScript stacks.', bullets: ['Component-driven scalable architecture', 'Server-side & static edge rendering', 'Smooth animations & zero layout shift'] },
      { title: 'Custom Web Applications', description: 'Portals, booking engines, dashboards, and SaaS MVPs tailored to your exact business workflow.', bullets: ['Role-based authentication & dashboards', 'REST / GraphQL API integrations', 'Clean database schema design'] },
      { title: 'WhatsApp, Payment & CRM APIs', description: 'Wire Razorpay/UPI checkouts, WhatsApp webhooks, and CRM lead syncing seamlessly.', bullets: ['Razorpay, Stripe & UPI payment integration', 'Automated email & WhatsApp notifications', 'Google Maps & Analytics wiring'] },
      { title: 'Speed & Core Web Vitals Tuning', description: 'Compress bundles, lazy-load media, and optimize caching so pages load almost instantaneously.', bullets: ['90+ Lighthouse Performance scores', 'Next-gen WebP/SVG asset optimization', 'CDN & edge caching setup'] },
      { title: 'SSL, Security & Hardening', description: 'Always-on HTTPS encryption, input validation, and spam protection on every form.', bullets: ['TLS 1.3 SSL configuration', 'Form spam & rate-limit protection', 'Clean dependency maintenance'] },
      { title: 'Hosting, Domain & Maintenance', description: 'Hassle-free deployment on Vercel, Hostinger, or cloud servers plus ongoing technical support.', bullets: ['DNS & SSL zero-downtime setup', 'Regular backups & uptime monitoring', 'Fast support via +91 9573636632'] },
    ],
    processSteps: buildSteps([
      [FileText, 'Architecture Planning', 'We choose the leanest tech stack and map routes, integrations, and data needs.'],
      [Code2, 'Clean Front-End Build', 'We translate approved UI into responsive, accessible React/HTML components.'],
      [Zap, 'API & Form Integration', 'We wire enquiry forms, WhatsApp, analytics, and payment gateways.'],
      [ShieldCheck, 'QA & Speed Testing', 'Cross-browser, mobile viewport, and Core Web Vitals performance checks.'],
      [Globe, 'Production Deployment', 'Zero-downtime launch with SSL, custom domain DNS, and sitemap submission.'],
      [TrendingUp, 'Ongoing Support', 'Continuous updates, backups, and feature additions as you grow.'],
    ]),
    featureCards: [
      { title: 'Sub-Second Load Speed', description: 'Fast sites rank higher on Google and convert more paid ad clicks.' },
      { title: '100% Code Ownership', description: 'No proprietary lock-in — your domain, code, and assets belong to you.' },
      { title: 'Secure & Reliable', description: 'HTTPS encryption, clean validation, and dependable uptime.' },
      { title: 'SEO-Friendly Markup', description: 'Semantic HTML, clean URLs, and schema built into the foundation.' },
      { title: 'Seamless Integrations', description: 'WhatsApp, Razorpay, Google Maps, and Analytics wired cleanly.' },
      { title: 'Dedicated Support', description: 'Direct developer support whenever you need updates or new pages.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '0.8s Page Load', summary: 'Migrated a sluggish store to a modern React storefront, cutting load time to 0.8s and lifting conversion rate.' },
      { industry: 'Local Business', resultBadge: '99/100 Speed Score', summary: 'Built a lightweight multi-page service site achieving 99/100 mobile Lighthouse performance.' },
      { industry: 'B2B Company', resultBadge: 'Custom Quote Portal', summary: 'Engineered an interactive product specification & quote-request portal integrated with CRM.' },
      { industry: 'Healthcare Provider', resultBadge: 'Online Slot Booking', summary: 'Developed a fast clinic website with instant WhatsApp and slot-booking API integration.' },
      { industry: 'Educational Institution', resultBadge: 'Zero-Downtime Launch', summary: 'Handled peak admission traffic spikes smoothly with edge-cached static & API architecture.' },
    ],
    faqs: [
      { q: 'What technologies do you use for web development?', a: 'We specialize in React, Next.js, Tailwind CSS, Node.js, and modern cloud hosting, as well as WordPress/Shopify when requested.' },
      { q: 'Will I own my website code and domain?', a: 'Yes, 100%. All domains, hosting access, and source repositories belong to you.' },
      { q: 'Do you provide maintenance after launch?', a: 'Yes, we offer ongoing maintenance & support for updates, backups, and new features.' },
      { q: 'Can you integrate Razorpay, UPI, or WhatsApp?', a: 'Yes, we regularly integrate Indian payment gateways, WhatsApp APIs, and CRM webhooks.' },
    ],
  },

  '/services/ecommerce-website': {
    title: 'E-Commerce Website Development in Hyderabad | Maha Digital Hub',
    badgeLabel: 'E-Commerce Website',
    heroLogo: makeHeroLogo(ShoppingBag, 'from-emerald-500 to-cyan-600'),
    heroImage: facebookAdsImg,
    heroAlt: 'E-Commerce Storefront Solutions by Maha Digital Hub',
    heroHeadline: 'Online Stores Built to Sell 24/7.',
    heroSubheadline:
      'Fast, easy-to-manage E-Commerce storefronts with UPI/Razorpay checkout, inventory management, and Meta/Google Shopping integration.',
    overviewParagraphs: [
      'Your online store shouldn’t lose shoppers to slow product pages or clunky checkouts. Maha Digital Hub builds sleek, high-converting E-Commerce websites tailored for Indian shoppers — with instant UPI, cards, COD options, and mobile-first browsing.',
      'Manage products, prices, offers, and orders effortlessly while plugging directly into Meta Catalog and Google Shopping Ads.',
    ],
    whatIsHeading: 'What Are E-Commerce Solutions?',
    whatIsBullets: [
      'Complete online storefronts with product catalogs, variants, cart & checkout.',
      'Seamless UPI, Razorpay, Stripe, card & Cash-on-Delivery support.',
      'Easy-to-use admin dashboard to add products, coupons, and track orders.',
      'Built-in SEO product schema and Meta/Google Shopping feed readiness.',
    ],
    servicesSectionTitle: 'E-Commerce Website Services',
    servicesTabs: [
      { title: 'Custom D2C Storefronts', description: 'Brand-first online stores designed to showcase products beautifully and maximize average order value.', bullets: ['Clean category filtering & search', 'High-res product galleries & variants', 'Sticky mobile Add-to-Cart bar'] },
      { title: 'UPI & Payment Gateway Setup', description: 'Frictionless checkout supporting UPI apps (GPay, PhonePe, Paytm), cards, netbanking, and COD.', bullets: ['Razorpay, Cashfree & Stripe setup', '0% extra agency transaction cut', 'Automated order confirmation alerts'] },
      { title: 'Inventory & Order Dashboard', description: 'Update stock, launch flash-sale coupons, and manage shipping statuses without touching code.', bullets: ['Easy product & variant uploads', 'Discount codes & bundle pricing', 'Order & customer history export'] },
      { title: 'Shopping Ads & Pixel Sync', description: 'Connect your product catalog directly to Meta Pixel, CAPI, and Google Merchant Center.', bullets: ['ViewContent, AddToCart & Purchase events', 'Dynamic cart-recovery ad feeds', 'Google Shopping product schema'] },
      { title: 'WhatsApp Order & Support', description: 'Let hesitant buyers ask sizing or delivery questions on WhatsApp right from the product page.', bullets: ['Product-specific WhatsApp enquiry button', 'Order status update triggers', 'COD confirmation workflows'] },
      { title: 'Store Speed & Conversion Tuning', description: 'Optimize image loading and 1-page checkout speed so mobile shoppers complete orders fast.', bullets: ['Fast mobile catalog browsing', 'Trust badges & transparent shipping info', 'Cart abandonment reduction'] },
    ],
    processSteps: buildSteps([
      [FileText, 'Catalog & Flow Planning', 'We organize your categories, variants, shipping rules, and payment methods.'],
      [Palette, 'Storefront UI Design', 'We design high-converting product cards, collection grids, and mobile checkout.'],
      [ShoppingBag, 'Store & Payment Build', 'We configure products, cart, UPI/Razorpay checkout, and admin controls.'],
      [Zap, 'Pixel & Feed Wiring', 'We connect Meta Pixel, GA4 E-commerce tracking, and Shopping feeds.'],
      [CheckCircle2, 'Test Orders & QA', 'End-to-end test transactions across UPI, cards, and mobile devices.'],
      [TrendingUp, 'Launch & Growth', 'Go live with ready-to-run Meta & Google Shopping campaigns.'],
    ]),
    featureCards: [
      { title: 'UPI & Instant Checkout', description: 'Seamless GPay, PhonePe, Paytm, card, and COD flows built for India.' },
      { title: 'Easy Self-Management', description: 'Add products, change prices, and run festive sales in minutes.' },
      { title: 'Mobile-First Shopping', description: 'Thumb-friendly browsing and sticky checkout buttons on every phone.' },
      { title: 'Ad-Ready Architecture', description: 'Pre-wired for Meta Advantage+ Shopping and Google Shopping Ads.' },
      { title: 'Fast Catalog Speed', description: 'Optimized product imagery so shoppers never bounce.' },
      { title: '100% Store Ownership', description: 'Your customer data, domain, and revenue stay completely yours.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '2.4x Conversion Rate', summary: 'Launched a custom D2C storefront with 1-click UPI checkout, lifting mobile conversion rate by 2.4x.' },
      { industry: 'Local Business', resultBadge: 'Pan-India Online Orders', summary: 'Took a Hyderabad retail store online, expanding beyond local walk-ins to pan-India shipping.' },
      { industry: 'B2B Company', resultBadge: 'B2B Bulk Order Portal', summary: 'Added tiered wholesale pricing and GST invoicing to streamline repeat dealer orders.' },
      { industry: 'Healthcare Provider', resultBadge: 'Wellness Store Launch', summary: 'Built an online supplement & wellness catalog with doctor-recommended bundles.' },
      { industry: 'Educational Institution', resultBadge: 'Course & Book Checkout', summary: 'Enabled instant UPI enrollment and study-material ordering online.' },
    ],
    faqs: [
      { q: 'Which payment methods can my store accept?', a: 'UPI (GPay, PhonePe, Paytm), debit/credit cards, netbanking, wallets, and Cash on Delivery via Razorpay, Cashfree, or Stripe.' },
      { q: 'Can I add and edit products myself?', a: 'Yes! We provide a simple admin dashboard and a walkthrough so you can manage products, stock, and offers anytime.' },
      { q: 'Can you run Meta and Google Ads for my new store?', a: 'Yes, we connect your store directly to Meta Pixel/Catalog and Google Merchant Center for immediate ad scaling.' },
      { q: 'Do you support GST invoices and shipping setup?', a: 'Yes, we configure Indian shipping zones, flat/weight rates, and GST-ready order invoices.' },
    ],
  },

  '/services/custom-cms': {
    title: 'Custom CMS Websites in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Custom CMS Websites',
    heroLogo: makeHeroLogo(Layers, 'from-violet-600 to-indigo-600'),
    heroImage: websiteDesignImg,
    heroAlt: 'Custom CMS Websites by Maha Digital Hub',
    heroHeadline: 'Update Your Website Anytime. Zero Code Needed.',
    heroSubheadline:
      'Flexible, secure Custom CMS & Admin websites by Maha Digital Hub so your team can publish pages, blogs, and offers in seconds.',
    overviewParagraphs: [
      'You shouldn’t have to wait days for a developer just to change a price, post a blog, or update a team photo. Maha Digital Hub builds clean Custom CMS websites that give your team effortless editing control without sacrificing speed or design.',
      'Whether you need a headless CMS with React/Next.js or a hardened custom WordPress architecture, we tailor the admin panel to your exact content types.',
    ],
    whatIsHeading: 'What Is a Custom CMS Website?',
    whatIsBullets: [
      'A tailored Content Management System built around your exact pages & offers.',
      'Edit text, images, blogs, pricing, and FAQs from an intuitive dashboard.',
      'Role-based permissions so team members only edit what they should.',
      'Fast front-end performance without bloated third-party plugin slowdowns.',
    ],
    servicesSectionTitle: 'Custom CMS Services',
    servicesTabs: [
      { title: 'Tailored Admin Dashboards', description: 'Clean fields labeled for your business — services, team, testimonials, blogs, and offers.', bullets: ['Zero confusing clutter for non-tech staff', 'Instant live preview & publish', 'Image auto-optimization on upload'] },
      { title: 'Headless CMS + React/Next.js', description: 'Combine the editing ease of a CMS with the blazing speed and security of a React front-end.', bullets: ['Sub-second static/edge page delivery', 'Immune to common WordPress plugin hacks', 'Seamless Sanity, Strapi or custom API integration'] },
      { title: 'SEO & Metadata Controls', description: 'Edit page titles, meta descriptions, slugs, and Open Graph images right from the CMS.', bullets: ['Built-in SEO field validation', 'Automatic XML sitemap updates', 'Clean canonical URL management'] },
      { title: 'Multi-User Roles & Workflows', description: 'Separate draft, review, and publish permissions for writers, marketers, and admins.', bullets: ['Editor vs. Admin access control', 'Safe draft previews before publishing', 'Audit-friendly content updates'] },
      { title: 'Custom WordPress & Migrations', description: 'Need WordPress? We build lightweight custom themes and migrate legacy sites cleanly.', bullets: ['Zero bloated page-builder lag', 'Security hardening & automated backups', 'Preserved URLs & SEO rankings'] },
      { title: 'Training & Recorded Walkthrough', description: 'Every CMS project includes a recorded video walkthrough so your team feels confident from day one.', bullets: ['Step-by-step video handover', 'Clear documentation for common edits', 'Ongoing technical support when needed'] },
    ],
    processSteps: buildSteps([
      [FileText, 'Content Model Audit', 'We list every content type your team updates regularly (blogs, services, prices, media).'],
      [Layers, 'CMS Schema Design', 'We build structured, foolproof editing fields tailored to your workflow.'],
      [Code2, 'Front-End & CMS Wiring', 'We connect your custom design cleanly to the CMS API or dashboard.'],
      [ShieldCheck, 'Permissions & Security', 'We configure role-based access, SSL, and automated backups.'],
      [CheckCircle2, 'Team Training Handover', 'Live walkthrough + recorded guide so anyone on your team can publish.'],
      [TrendingUp, 'Ongoing Support', 'Fast assistance whenever you want to add new content sections.'],
    ]),
    featureCards: [
      { title: 'Self-Serve Updates', description: 'Change prices, banners, and blogs in seconds without waiting on support.' },
      { title: 'Zero Plugin Bloat', description: 'Clean architecture keeps your site fast and secure year-round.' },
      { title: 'Built-In SEO Fields', description: 'Control titles, descriptions, and schema easily on every new page.' },
      { title: 'Role-Based Access', description: 'Keep sensitive settings safe while empowering your marketing team.' },
      { title: 'Recorded Walkthrough', description: 'Includes a custom handover video for effortless team onboarding.' },
      { title: 'Scales With Your Brand', description: 'Add new case studies, locations, and landing pages anytime.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: 'Instant Offer Launches', summary: 'Built a custom banner & collection CMS so the marketing team launches festive sales in 5 minutes.' },
      { industry: 'Local Business', resultBadge: '10x Faster Updates', summary: 'Replaced static HTML pages with a simple CMS for updating service packages and gallery photos.' },
      { industry: 'B2B Company', resultBadge: '50+ Resource Pages', summary: 'Empowered the B2B team to publish 50+ SEO guides and case studies independently.' },
      { industry: 'Healthcare Provider', resultBadge: 'Easy Doctor Schedules', summary: 'Created a custom CMS for managing doctor profiles, specialties, and clinic timings.' },
      { industry: 'Educational Institution', resultBadge: 'Live Notice & Course CMS', summary: 'Enabled staff to post admission dates, syllabi, and campus news instantly.' },
    ],
    faqs: [
      { q: 'Will my team need coding knowledge to update the website?', a: 'Not at all. The CMS dashboard is as easy as filling out a simple form, and we include a recorded training video.' },
      { q: 'Can you build a headless CMS with React?', a: 'Yes! Headless CMS + React/Next.js gives you both instant editing and top-tier speed and security.' },
      { q: 'Can we add a blog and case studies section?', a: 'Yes, blogs, portfolios, FAQs, and team members are all easy to manage inside your CMS.' },
      { q: 'What if we need help later?', a: 'Maha Digital Hub provides ongoing maintenance and support via phone or WhatsApp (+91 9573636632).' },
    ],
  },

  '/services/branding': {
    title: 'Branding & Logo Design Agency in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Branding',
    heroLogo: makeHeroLogo(Award, 'from-fuchsia-500 to-purple-700'),
    heroImage: socialMediaImg,
    heroAlt: 'Brand Identity and Logo Design by Maha Digital Hub',
    heroHeadline: 'Memorable Identities. Unmistakable Authority.',
    heroSubheadline:
      'Logos, visual identity systems, brand guidelines, and packaging by Maha Digital Hub that make businesses look world-class from day one.',
    overviewParagraphs: [
      'Before a customer reads a single word, your logo, colors, and typography communicate how trustworthy and premium your business is. Maha Digital Hub crafts cohesive brand identities that stand out in crowded markets.',
      'From startups launching in Hyderabad to established businesses ready for a modern rebrand, we build visual systems that look sharp across websites, social media, packaging, and print.',
    ],
    whatIsHeading: 'What Is Strategic Branding?',
    whatIsBullets: [
      'Custom logo marks, wordmarks, and monogram systems built for versatility.',
      'Cohesive color palettes, typography pairings, and visual guidelines.',
      'Social media kits, business cards, brochures, and pitch deck templates.',
      'Consistent brand positioning that commands higher trust and pricing.',
    ],
    servicesSectionTitle: 'Branding Services',
    servicesTabs: [
      { title: 'Logo & Monogram Design', description: 'Distinctive, scalable vector logos that look equally crisp on a mobile favicon and a storefront signboard.', bullets: ['Multiple original concept directions', 'Full vector files (SVG, AI, PDF, PNG)', 'Light & dark background variations'] },
      { title: 'Brand Identity & Guidelines', description: 'A complete rulebook covering exact hex codes, fonts, spacing, and visual do’s & don’ts.', bullets: ['Primary & accent color system', 'Display & body font pairing', 'Brand voice & messaging cues'] },
      { title: 'Social Media Brand Kit', description: 'Ready-to-use profile avatars, highlight covers, and post templates for Instagram, LinkedIn & YouTube.', bullets: ['Branded carousel & reel cover templates', 'Consistent grid aesthetic', 'Canva / Figma editable assets'] },
      { title: 'Marketing Collateral & Print', description: 'Business cards, letterheads, brochures, flyers, and event standees aligned with your digital look.', bullets: ['Print-ready CMYK files', 'Brochure & catalog layout design', 'Consistent visual hierarchy'] },
      { title: 'Packaging & D2C Unboxing', description: 'Shelf-ready labels, boxes, and thank-you cards that turn first-time buyers into social sharers.', bullets: ['Die-line & label typography', 'QR code review/website integration', 'Print vendor coordination specs'] },
      { title: 'Brand Refresh & Rebranding', description: 'Modernize a dated identity without losing the recognition you’ve already earned.', bullets: ['Visual equity audit', 'Clean geometric logo refinement', 'Website & social rollout kit'] },
    ],
    processSteps: buildSteps([
      [FileText, 'Brand Discovery', 'We explore your values, target audience, competitors, and desired brand personality.'],
      [Sparkles, 'Concept Exploration', 'We sketch and present distinct, original logo and visual directions.'],
      [Palette, 'Identity Refinement', 'We polish the chosen direction, pairing colors, typography, and icon style.'],
      [Layers, 'Brand System Build', 'We create social kits, stationery, and real-world mockups.'],
      [CheckCircle2, 'Brand Guidelines', 'We compile your complete brand book for consistent future use.'],
      [Award, 'Final Vector Handover', 'You receive all editable source and web-ready asset files.'],
    ]),
    featureCards: [
      { title: '100% Original Vectors', description: 'Custom-crafted SVG and print-ready vector files — zero stock clip-art.' },
      { title: 'Multi-Channel Ready', description: 'Looks sharp on websites, Instagram, WhatsApp DP, and physical print.' },
      { title: 'Complete Style Guide', description: 'Exact colors and fonts documented so your team stays consistent.' },
      { title: 'Higher Perceived Value', description: 'Premium branding helps you command better pricing and client trust.' },
      { title: 'Social & Print Kits', description: 'Everything you need to launch across digital and offline channels.' },
      { title: 'Fast Turnaround', description: 'From initial concepts to final brand handover in days, not months.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '+40% Brand Recall', summary: 'Crafted a luxury D2C identity and packaging suite that elevated perceived product value immediately.' },
      { industry: 'Local Business', resultBadge: 'Standout Local Look', summary: 'Rebranded a Hyderabad clinic and studio with a crisp geometric mark, unifying signage, site, and Reels.' },
      { industry: 'B2B Company', resultBadge: 'Investor-Ready Identity', summary: 'Built a modern corporate brand book and pitch deck that helped close enterprise partnerships.' },
      { industry: 'Healthcare Provider', resultBadge: 'Warm & Trustworthy UI', summary: 'Balanced clinical credibility with approachable colors across patient brochures and digital ads.' },
      { industry: 'Educational Institution', resultBadge: 'Unified Campus Brand', summary: 'Standardized logo usage, admission kits, and social templates across all departments.' },
    ],
    faqs: [
      { q: 'What file formats will I receive for my logo?', a: 'You receive full vector source files (SVG, PDF) plus high-resolution transparent PNGs for web, social, and print.' },
      { q: 'How many logo concepts and revisions are included?', a: 'We present multiple distinct directions and refine your selected concept until you are 100% satisfied.' },
      { q: 'Can you match my new website to the new branding?', a: 'Yes! We frequently pair Branding with Web Designing and Social Media Management for a seamless launch.' },
      { q: 'Do I get full commercial rights to the brand assets?', a: 'Yes, 100% ownership and commercial rights transfer to you upon completion.' },
    ],
  },

  '/services/influencer-marketing': {
    title: 'Influencer Marketing Agency in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Influencer Marketing',
    heroLogo: makeHeroLogo(Users, 'from-rose-500 to-orange-500'),
    heroImage: videoEditingImg,
    heroAlt: 'Influencer Marketing Campaigns by Maha Digital Hub',
    heroHeadline: 'Trusted Voices. Viral Local & National Reach.',
    heroSubheadline:
      'Creator discovery, Reels collaborations, and performance-tracked influencer campaigns by Maha Digital Hub across Hyderabad and India.',
    overviewParagraphs: [
      'People trust creators they follow far more than traditional banner ads. Maha Digital Hub connects your brand with vetted Telugu, Hyderabad, and pan-India creators on Instagram and YouTube who genuinely match your buyer demographic.',
      'We handle creator shortlisting, script briefs, deliverables tracking, usage rights, and whitelisting so your influencer spend drives real enquiries and sales — not just vanity views.',
    ],
    whatIsHeading: 'What Is Influencer Marketing?',
    whatIsBullets: [
      'Partnering with vetted micro, macro, and local creators to showcase your brand.',
      'Authentic Reels, unboxings, store visits, and honest product reviews.',
      'Full campaign management: shortlisting, negotiation, briefing & tracking.',
      'Ability to boost top creator Reels as paid Meta Ads for extra ROAS.',
    ],
    servicesSectionTitle: 'Influencer Marketing Services',
    servicesTabs: [
      { title: 'Creator Discovery & Vetting', description: 'We audit engagement rates, audience city/age, and past brand fit to weed out fake-follower accounts.', bullets: ['Hyderabad & Telugu regional creator network', 'Pan-India niche & D2C creators', 'Audience authenticity & engagement checks'] },
      { title: 'Campaign Strategy & Briefing', description: 'Clear creative briefs with hooks, talking points, and mandatory CTAs so every Reel converts.', bullets: ['Hook-first creative direction', 'Promo code & UTM link tracking', 'Deliverable timeline management'] },
      { title: 'Local Store & Clinic Visits', description: 'Bring local lifestyle creators to your Hyderabad store, restaurant, or clinic for high-trust walkthrough Reels.', bullets: ['On-site shoot coordination', 'Geo-tagged Reels & Story sequences', 'Immediate local footfall spikes'] },
      { title: 'D2C Product Seeding & UGC', description: 'Get authentic unboxing, demo, and testimonial videos from creators you can reuse in paid ads.', bullets: ['UGC usage rights negotiation', 'Multi-creator product launches', 'High-converting ad creative library'] },
      { title: 'Creator Whitelisting & Paid Boost', description: 'Amplify top-performing creator Reels through Meta Ads Manager to reach hundreds of thousands of lookalikes.', bullets: ['Paid partnership ad permissions', 'Lower CPMs with native creator feel', 'Conversion & WhatsApp tracking'] },
      { title: 'ROI & Reach Reporting', description: 'Track views, saves, shares, promo code redemptions, and enquiry spikes from every creator.', bullets: ['Creator-by-creator cost-per-view', 'Link click & lead attribution', 'Repeatable winning-creator roster'] },
    ],
    processSteps: buildSteps([
      [Target, 'Goal & Audience Brief', 'We define your target city, niche, budget, and campaign KPIs (footfall, DMs, or sales).'],
      [Users, 'Creator Shortlisting', 'We curate a vetted list of creators with real local engagement and audience match.'],
      [FileText, 'Negotiation & Scripting', 'We handle pricing, deliverables, and creative briefs with clear CTAs.'],
      [Sparkles, 'Production & Review', 'Creators shoot and share drafts for brand alignment before publishing.'],
      [TrendingUp, 'Go-Live & Paid Boost', 'Reels go live with tracked links/codes, and top performers can be boosted via Meta Ads.'],
      [BarChart3, 'Performance Wrap-Up', 'Complete campaign report covering reach, engagement, and enquiry ROI.'],
    ]),
    featureCards: [
      { title: 'Vetted Real Audiences', description: 'Zero bot-inflated creators — every profile is audited for real engagement.' },
      { title: 'Hyderabad & Pan-India Reach', description: 'Tap into Telugu regional stars or pan-India category creators.' },
      { title: 'End-to-End Management', description: 'We handle outreach, follow-ups, scripts, and posting schedules for you.' },
      { title: 'Reusable UGC Assets', description: 'Use creator videos across your website, Meta Ads, and Reels.' },
      { title: 'Tracked Links & Codes', description: 'Measure actual clicks, DMs, and sales — not just views.' },
      { title: 'Pairs With Meta Ads', description: 'Turn winning creator Reels into high-ROAS paid ad creatives.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '3.9x Launch ROAS', summary: 'Seeded 12 micro-creators for a D2C launch and whitelisted the top 3 Reels, hitting 3.9x blended ROAS.' },
      { industry: 'Local Business', resultBadge: '120K+ Local Views', summary: 'Coordinated 5 Hyderabad lifestyle creators for a weekend launch, driving 120K+ local views and packed walk-ins.' },
      { industry: 'B2B Company', resultBadge: 'Industry Podcast & LinkedIn', summary: 'Partnered with niche industry voices to host product breakdowns and drive qualified B2B signups.' },
      { industry: 'Healthcare Provider', resultBadge: '2x Trust & Enquiries', summary: 'Collaborated with wellness creators for transparent clinic tours and Q&A Reels.' },
      { industry: 'Educational Institution', resultBadge: '4x Webinar Signups', summary: 'Worked with student & career creators to promote counseling webinars across Telangana & AP.' },
    ],
    faqs: [
      { q: 'How do you pick the right influencers for our brand?', a: 'We vet creators based on audience location (e.g., Hyderabad), real engagement rate, comment quality, and past brand performance.' },
      { q: 'Can we work with micro-influencers on a modest budget?', a: 'Yes! Micro and nano creators often deliver higher trust and better cost-per-engagement than expensive celebrity posts.' },
      { q: 'Can we reuse the creator videos in our Meta Ads?', a: 'Yes, we can include ad usage rights or creator whitelisting in the campaign agreement.' },
      { q: 'Do you manage the communication and deadlines with creators?', a: '100%. Maha Digital Hub handles outreach, negotiation, creative briefs, draft approvals, and final reporting.' },
    ],
  },

  '/services/video-editing': {
    title: 'Reels & Video Editing Services in Hyderabad | Maha Digital Hub',
    badgeLabel: 'Video Editing',
    heroLogo: makeHeroLogo(Film, 'from-rose-500 to-purple-600'),
    heroImage: videoEditingSuiteImg,
    heroAlt: 'Video Editing and Reels Production by Maha Digital Hub',
    heroHeadline: 'Scroll-Stopping Reels & Video Editing.',
    heroSubheadline:
      'Complete 10-Reels production package including direct shoot guidance, dynamic cuts, captions, sound design, and color grading by Maha Digital Hub.',
    overviewParagraphs: [
      'Short-form video is the fastest way to capture attention on Instagram Reels, YouTube Shorts, and Facebook. At Maha Digital Hub in Vidyanagar, Hyderabad, our editors turn raw footage into high-retention vertical videos that hook viewers in the first 3 seconds.',
      'Our flagship 10-Reels Video Editing package includes full end-to-end editing — covering pacing, animated captions, motion graphics, sound effects, and export optimization for maximum reach.',
    ],
    whatIsHeading: 'What Is Included in Our Video Editing Package?',
    whatIsBullets: [
      '10 high-retention vertical Reels / Shorts professionally edited end-to-end.',
      '3-second hook structuring, dynamic cuts, b-roll overlays & motion captions.',
      'Color grading, background music, trending audio & crisp SFX sound design.',
      'Optional pairing with our Social Media Management plan (20 posts + 5 AI videos + shoot).',
    ],
    servicesSectionTitle: 'Video Editing & Reels Services',
    servicesTabs: [
      {
        title: '10 Reels Package',
        description:
          'Our signature package delivering 10 polished, algorithm-ready Reels including full editing, captions, transitions, and hook optimization.',
        bullets: [
          '10 complete Reels edited & delivered in 9:16 4K/1080p',
          'Hook-first opening frames to boost watch time',
          '2 rounds of fast revisions per batch',
        ],
      },
      {
        title: 'Direct Shoot & AI Video Production',
        description:
          'Need help shooting on-site in Hyderabad or creating AI spokesperson/product videos? We support both direct shoots and modern AI video generation.',
        bullets: [
          'On-site Hyderabad shoot direction & lighting',
          '5 AI-generated promo videos available in monthly SMM',
          'Teleprompter & script cueing for founders & doctors',
        ],
      },
      {
        title: 'Animated Captions & Motion Graphics',
        description:
          'Keep silent scrollers watching with crisp kinetic subtitles, lower thirds, and branded visual callouts.',
        bullets: [
          'High-contrast Hormozi/clean brand subtitle styles',
          'Custom logo intros, callout badges & price tags',
          'Product highlight zoom & speed-ramp effects',
        ],
      },
      {
        title: 'Performance Ad Video Creatives',
        description:
          'Direct-response video edits built specifically for Meta Ads and YouTube Ads to maximize CTR and WhatsApp enquiries.',
        bullets: [
          'Multiple 3-second hook variations for A/B testing',
          'Problem-agitate-solution ad pacing',
          'Clear end-screen CTA & offer overlays',
        ],
      },
      {
        title: 'Color Grading & Sound Design',
        description:
          'Give smartphone or camera footage a rich, studio-grade look and clean voice clarity without background noise.',
        bullets: [
          'Vocal noise removal & crisp EQ leveling',
          'Cinematic LUT color matching across all 10 Reels',
          'Subtle whooshes, pops & beat-synced cuts',
        ],
      },
      {
        title: 'Platform-Ready Export & Covers',
        description:
          'Every Reel is delivered with custom thumbnail cover frames for your Instagram grid and Shorts feed.',
        bullets: [
          'Instagram Reels, YouTube Shorts & Facebook ready',
          'Custom 4:5 / 9:16 grid cover thumbnails',
          'Fast Google Drive / cloud delivery',
        ],
      },
    ],
    processSteps: buildSteps([
      [FileText, 'Script & Hook Planning', 'We review your goals and outline 10 engaging Reel concepts and 3-second hooks.'],
      [Film, 'Footage Review or Direct Shoot', 'Share raw clips or schedule a Hyderabad direct shoot / AI video session with our team.'],
      [Sparkles, 'Rough Cut & Pacing', 'We trim dead air, tighten pacing, and structure story beats for high retention.'],
      [Palette, 'Captions, Motion & Color', 'We add branded subtitles, b-roll, graphics, color grading, and beat-synced sound design.'],
      [CheckCircle2, 'Review & Polish', 'Quick feedback round so every Reel matches your brand tone and offer details.'],
      [TrendingUp, 'Publish & Scale With Ads', 'Upload organically or pair with Meta Ads to multiply reach and leads.'],
    ]),
    featureCards: [
      { title: '10-Reels Production Batch', description: 'Complete batch of 10 professionally edited, retention-focused Reels.' },
      { title: '3-Second Hook Mastery', description: 'Opening frames engineered to stop thumbs on Instagram and YouTube.' },
      { title: 'Animated Subtitles', description: 'Clean, readable captions that keep viewers watching even on mute.' },
      { title: 'Direct Shoot + AI Options', description: 'Flexible production from raw phone clips, direct shoots, or AI videos.' },
      { title: 'Ad-Ready Variations', description: 'Reels built to double as high-converting Meta & YouTube ad creatives.' },
      { title: 'Fast Turnaround', description: 'Consistent batch delivery so your posting schedule never stalls.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '3.8x Reels Reach', summary: 'Edited 10 product-demo and unboxing Reels that lifted organic reach 3.8x and powered Meta Advantage+ ads.' },
      { industry: 'Local Business', resultBadge: '120K+ Hyderabad Views', summary: 'Produced 10 local walkthrough Reels for a Hyderabad showroom, driving 120K+ regional views and weekend footfall.' },
      { industry: 'B2B Company', resultBadge: 'Founder Authority Reels', summary: 'Turned 1 hour of founder interview footage into 10 crisp LinkedIn & Reels clips.' },
      { industry: 'Healthcare Provider', resultBadge: '2x Consultation Bookings', summary: 'Edited 10 doctor Q&A Reels with clear subtitles, doubling patient enquiries.' },
      { industry: 'Educational Institution', resultBadge: '4x Student Engagement', summary: 'Created campus tour and placement highlight Reels ahead of admissions.' },
    ],
    faqs: [
      { q: 'What does the 10-Reels Video Editing package include?', a: 'It includes 10 complete vertical Reels (Instagram Reels / YouTube Shorts) with full editing, dynamic cuts, animated captions, color grading, sound design, and cover thumbnails.' },
      { q: 'Do you also offer direct shoot and AI-generated videos?', a: 'Yes! Our Social Media Management plan includes 20 posts, 5 AI-generated videos, and direct shoot & editing support, or you can book standalone Reels shoots.' },
      { q: 'How long are the edited Reels?', a: 'Typically 20 to 60 seconds — optimized for maximum watch-time completion and shares.' },
      { q: 'How fast do I receive my 10 edited Reels?', a: 'First drafts begin arriving within 3–5 business days of receiving your footage.' },
    ],
  },

  '/services/linkedin-optimization': {
    title: 'LinkedIn Profile Optimization in Hyderabad | Maha Digital Hub',
    badgeLabel: 'LinkedIn Optimization',
    heroLogo: makeHeroLogo(Briefcase, 'from-sky-600 to-indigo-700'),
    heroImage: linkedinExecImg,
    heroAlt: 'LinkedIn Profile Optimization by Maha Digital Hub',
    heroHeadline: 'Turn Your LinkedIn Into a B2B Lead Magnet.',
    heroSubheadline:
      'Complete LinkedIn Profile & Company Page Optimization by Maha Digital Hub — headline, banner, About story, SEO keywords & Featured funnel.',
    overviewParagraphs: [
      'Decision-makers, recruiters, and B2B clients check your LinkedIn profile before replying to your message or accepting a call. A half-filled profile costs you high-value opportunities.',
      'At Maha Digital Hub, our LinkedIn Profile Optimization service transforms your personal profile or company page into an authoritative, keyword-searchable landing page built to attract inbound leads.',
    ],
    whatIsHeading: 'What Is Included in Our LinkedIn Optimization?',
    whatIsBullets: [
      'Custom LinkedIn cover banner design aligned with your brand & offer.',
      'Keyword-rich headline, About section & Experience rewrite for LinkedIn Search.',
      'Featured section setup with lead magnets, website links & WhatsApp/call CTAs.',
      'Skills, endorsements & Creator Mode tuning for higher profile views.',
    ],
    servicesSectionTitle: 'LinkedIn Profile Optimization Services',
    servicesTabs: [
      {
        title: 'Profile Rewrite & SEO',
        description:
          'Complete overhaul of your headline, About summary, and role descriptions so prospects immediately understand what you do and how to hire you.',
        bullets: [
          'Value-driven headline (beyond just a job title)',
          'Story-led About section with clear services & CTA',
          'Industry keyword placement for LinkedIn search',
        ],
      },
      {
        title: 'Custom Banner & Visual Branding',
        description:
          'We design a crisp, custom LinkedIn cover banner featuring your positioning, proof points, and Maha Digital Hub-grade aesthetics.',
        bullets: [
          'Custom 1584×396 high-res LinkedIn banner',
          'Profile photo framing & background cleanup tips',
          'Branded Featured thumbnail graphics',
        ],
      },
      {
        title: 'Featured Funnel & Lead Setup',
        description:
          'Turn profile visitors into leads using the Featured section with links to your website, case studies, or booking calendar.',
        bullets: [
          'Custom CTA button setup (Book a Call / Visit Website)',
          'Case study & portfolio links in Featured',
          'Direct WhatsApp / Contact funnel integration',
        ],
      },
      {
        title: 'Company Page Optimization',
        description:
          'Set up or refresh your business’s LinkedIn Company Page with consistent branding, specialties, and employee linking.',
        bullets: [
          'Company tagline, overview & industry tags',
          'Custom cover banner & logo sizing',
          'Lead-gen CTA button configuration',
        ],
      },
    ],
    processSteps: buildSteps([
      [FileText, 'Profile & Goal Audit', 'We review your current LinkedIn profile, target clients/recruiters, and industry keywords.'],
      [Search, 'Keyword & Positioning Map', 'We identify the exact search terms B2B buyers use to find specialists in your niche.'],
      [Sparkles, 'Headline, About & Experience Copy', 'We rewrite your entire profile with high-converting, credibility-first copy.'],
      [Palette, 'Custom Banner & Featured Visuals', 'We design a bespoke LinkedIn cover banner and Featured section thumbnails.'],
      [CheckCircle2, 'Profile Setup & Settings', 'We configure URL slug, Creator Mode, Skills, and CTA buttons cleanly.'],
      [TrendingUp, 'Launch & Growth Checklist', 'You receive a quick posting & outreach checklist to multiply profile views.'],
    ]),
    featureCards: [
      { title: 'Complete Profile Overhaul', description: 'End-to-end personal or company profile optimization for B2B authority.' },
      { title: 'Custom Cover Banner', description: 'Bespoke banner design that communicates your value in 2 seconds.' },
      { title: 'LinkedIn Search SEO', description: 'Keyword-tuned headline and skills so buyers find you organically.' },
      { title: 'Conversion-Ready Featured', description: 'Direct links to your website, case studies, or booking page.' },
      { title: 'Founder & Executive Focus', description: 'Built for agency owners, consultants, doctors, and B2B leaders.' },
      { title: 'Fast 3–5 Day Delivery', description: 'Quick turnaround from brief to a fully revamped LinkedIn presence.' },
    ],
    caseStudies: [
      { industry: 'E-commerce Website', resultBadge: '3x Wholesale Inquiries', summary: 'Optimized the founder’s LinkedIn profile and Featured catalog, driving 3x more B2B retail inquiries.' },
      { industry: 'Local Business', resultBadge: 'Hyderabad B2B Partnerships', summary: 'Refreshed a local agency leader’s profile, leading to steady corporate retainers in Hyderabad.' },
      { industry: 'B2B Company', resultBadge: '4x Profile Views in 30 Days', summary: 'Rewrote executive profiles and company page copy, quadrupling inbound profile views and demo requests.' },
      { industry: 'Healthcare Provider', resultBadge: 'Speaking & Clinic Trust', summary: 'Positioned a senior specialist’s LinkedIn with publications and clinic booking links.' },
      { industry: 'Educational Institution', resultBadge: 'Corporate Placement Tie-Ups', summary: 'Upgraded the placement cell’s LinkedIn presence to attract hiring partners.' },
    ],
    faqs: [
      { q: 'What is included in LinkedIn Profile Optimization?', a: 'It includes a full profile audit, custom cover banner design, keyword-optimized headline, About & Experience rewrite, Featured section setup, and CTA tuning.' },
      { q: 'How long does it take?', a: 'Most LinkedIn optimizations are completed and ready within 3 to 5 business days.' },
      { q: 'Do you optimize LinkedIn Company Pages too?', a: 'Yes, we optimize both personal founder/executive profiles and official LinkedIn Company Pages.' },
      { q: 'Can you also manage ongoing LinkedIn content?', a: 'Yes! You can pair this with our monthly Social Media Management or Content Marketing plans.' },
    ],
  },
};


export const SERVICES_CATALOGUE = [
  {
    title: 'Business websites',
    timeline: '7–14 days',
    desc: 'Custom multi-page sites for clinics, consultants, cafés, and service brands built to convert visitors into enquiries.',
    typeParam: 'Business+website',
    detailsPath: '/contact',
  },
  {
    title: 'Startup landing pages',
    timeline: '7–10 days',
    desc: 'High-clarity launch pages with interactive product previews, waitlist/demo capture, and fast edge performance.',
    typeParam: 'Startup+landing+page',
    detailsPath: '/contact',
  },
  {
    title: 'Startup MVPs',
    timeline: '2–4 weeks',
    desc: 'Working v1 web apps with auth, Turso/Postgres database, customer dashboard, and clean Git handover.',
    typeParam: 'Startup+MVP',
    detailsPath: '/contact',
  },
  {
    title: 'E-commerce',
    timeline: '2–4 weeks',
    desc: 'Bespoke D2C storefronts with variant cart drawers, Stripe/Razorpay/UPI checkout, and admin inventory screens.',
    typeParam: 'E-commerce',
    detailsPath: '/case-study',
  },
  {
    title: 'Redesigns & rescues',
    timeline: '10–14 days',
    desc: 'Replace sluggish templates or broken agency builds with clean, fast, maintainable custom React/Next.js code.',
    typeParam: 'Redesign',
    detailsPath: '/contact',
  },
  {
    title: 'Care plans',
    timeline: 'Ongoing',
    desc: 'Optional monthly updates, monitoring, copy/page edits, and priority fixes — cancel anytime with 30 days notice.',
    typeParam: 'Care+plan',
    detailsPath: '/contact',
  },
];

export const SERVICES_INCLUDED = [
  'Custom responsive UI built from scratch',
  'Next.js / React + TypeScript with 100% code ownership',
  'Direct collaboration with Maha Laxmi (no account managers)',
  'On-page SEO metadata, schema, and clean URLs',
  'Accessibility checks & reduced-motion support',
  'Vercel deployment + analytics + Loom handover walkthrough',
  '14-day post-launch bug warranty',
];

export const SERVICES_NOT_INCLUDED = [
  'Third-party SaaS subscriptions, domain fees, or paid APIs',
  'Brand naming, studio photography, or paid stock licenses',
  'Long-form copywriting from scratch without business notes',
  'Mid-build scope additions outside the signed fixed proposal',
];

export const GOOGLE_ADS_CONFIG = {
  badgeLabel: 'Google Ads',
  heroLogo: createElement(
    'svg',
    { viewBox: '0 0 64 64', className: 'h-12 w-12', 'aria-hidden': 'true' },
    createElement('path', {
      d: 'M44.5 11.2c-2.6-1.5-6-.6-7.5 2L19.6 43.3c-1.5 2.6-.6 6 2 7.5 2.6 1.5 6 .6 7.5-2l17.4-30.1c1.5-2.6.6-6-2-7.5z',
      fill: '#FBBC04',
    }),
    createElement('path', {
      d: 'M27.1 13.2c-1.5-2.6-4.9-3.5-7.5-2-2.6 1.5-3.5 4.9-2 7.5l17.4 30.1c1.5 2.6 4.9 3.5 7.5 2 2.6-1.5 3.5-4.9 2-7.5L27.1 13.2z',
      fill: '#4285F4',
    }),
    createElement('circle', { cx: '21.5', cy: '46.5', r: '5.5', fill: '#34A853' })
  ),
  heroImage: websiteDesignImg,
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
    { icon: FileText, title: 'PPC Audit', description: 'We audit your existing Google Ads account, landing pages, and conversion tracking to spot wasted spend and quick-win opportunities.' },
    { icon: Search, title: 'Keyword Research', description: 'We conduct deep keyword research to target high-intent terms that balance search volume, CPC competition, and buyer readiness.' },
    { icon: Target, title: 'Campaign Setup', description: 'We structure tightly themed ad groups, set geographic radiuses around Hyderabad or pan-India, and configure negative keywords.' },
    { icon: Sparkles, title: 'Ad Creation', description: 'We craft compelling ad copy, sitelinks, and call extensions aligned with your landing page for maximum Quality Score.' },
    { icon: TrendingUp, title: 'Optimization', description: 'We continuously refine bids, pause underperforming search terms, and test new ad variations to lower your cost per lead.' },
    { icon: BarChart3, title: 'Reporting & Analysis', description: 'We provide transparent reports covering impressions, clicks, calls, form leads, and ROI so you always know your return.' },
  ],
  featureCards: [
    { title: 'Geo-Targeting', description: 'Deliver ads to users in exact Hyderabad neighborhoods, pin codes, or pan-India cities so local businesses attract nearby walk-ins and calls.' },
    { title: 'Ad Extensions', description: 'Expand your search footprint with call, location, sitelink, and price extensions that boost visibility and click-through rate.' },
    { title: 'Dynamic Search Ads', description: 'Capture long-tail, high-intent searches automatically with dynamically matched headlines and landing URLs from your site.' },
    { title: 'Competitor Analysis', description: 'Analyze competitor ad copy, offers, and auction insights to position Maha Digital Hub clients ahead in every search.' },
    { title: 'Conversion Rate Optimization', description: 'Improve the percentage of ad clicks turning into calls and enquiries with faster pages, clear CTAs, and A/B testing.' },
    { title: 'Enhanced Brand Visibility', description: 'Appear consistently at the top of Search and Display networks so prospects remember and trust your brand before they buy.' },
  ],
  caseStudies: [
    { industry: 'E-commerce Website', resultBadge: '+150% CTR & 2x Online Sales', summary: 'An online D2C brand partnered with Maha Digital Hub to scale product sales. After restructuring their Shopping feed, pruning wasted broad-match keywords, and launching high-intent Search campaigns, their PPC CTR rose by 150% and online sales doubled within six months.' },
    { industry: 'Local Business', resultBadge: '3.2x More Calls in 45 Days', summary: 'A Hyderabad service business needed steady daily phone enquiries. We combined hyper-local radius targeting around Vidyanagar and Banjara Hills with call-only extensions, cutting cost-per-call by 38%.' },
    { industry: 'B2B Company', resultBadge: '42% Lower Cost Per Lead', summary: 'A B2B supplier struggled with irrelevant consumer clicks. By deploying strict phrase/exact match keyword lists and negative filters, we increased qualified quote requests while lowering CPL by 42%.' },
    { industry: 'Healthcare Provider', resultBadge: '2x Daily Patient Bookings', summary: 'For a multi-specialty clinic, we launched treatment-specific Search campaigns paired with click-to-call and WhatsApp booking forms, doubling daily patient appointments in the first month.' },
    { industry: 'Educational Institution', resultBadge: '4.8x Admission ROI', summary: 'During peak admission season, our geo-fenced Search and YouTube campaigns drove high-intent student and parent enquiries directly to counseling teams.' },
  ],
  faqs: [
    { q: 'What is Google Ads / PPC advertising?', a: 'Google Ads is a Pay-Per-Click advertising platform where your business appears at the top of Google Search, Maps, Shopping, and YouTube when potential customers search for your products or services. You only pay when someone clicks your ad.' },
    { q: 'How much budget do I need to start Google Ads?', a: 'We tailor Google Ads management plans to your business goals, and your daily Google ad spend can start modestly based on your local Hyderabad or pan-India competition. Contact us for a custom recommendation aligned with your target cost per lead.' },
    { q: 'How quickly will I start seeing leads or calls?', a: 'Unlike SEO which takes months, Google Ads campaigns begin generating impressions, clicks, and phone enquiries within 24 to 48 hours of going live.' },
    { q: 'Do you set up conversion tracking and WhatsApp/call tracking?', a: 'Yes. Every campaign includes Google Tag Manager, GA4, form submission tracking, and click-to-call / WhatsApp event tracking so you see exact lead numbers.' },
  ],
};

export const META_ADS_CONFIG = {
  badgeLabel: 'Meta Ads',
  heroLogo: createElement(
    'svg',
    { viewBox: '0 0 64 64', className: 'h-12 w-12', 'aria-hidden': 'true' },
    createElement(
      'defs',
      null,
      createElement(
        'linearGradient',
        { id: 'metaGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
        createElement('stop', { offset: '0%', stopColor: '#0081FB' }),
        createElement('stop', { offset: '50%', stopColor: '#0064E0' }),
        createElement('stop', { offset: '100%', stopColor: '#A855F7' })
      )
    ),
    createElement('path', {
      d: 'M19.5 20C12.8 20 8 25.9 8 33.4c0 6.8 4.1 11.6 9.8 11.6 4.5 0 7.7-2.8 12.2-9.6l2.1-3.2 2.1 3.2c4.5 6.8 7.7 9.6 12.2 9.6 5.7 0 9.8-4.8 9.8-11.6C56 25.9 51.2 20 44.5 20c-4.7 0-8.1 3-12.5 9.6C27.6 23 24.2 20 19.5 20zm0 5.4c2.8 0 5.2 2.2 8.7 7.6-3.2 4.9-5.5 6.6-8.4 6.6-3 0-5.4-2.5-5.4-6.2 0-4.4 2.1-8 5.1-8zm25 0c3 0 5.1 3.6 5.1 8 0 3.7-2.4 6.2-5.4 6.2-2.9 0-5.2-1.7-8.4-6.6 3.5-5.4 5.9-7.6 8.7-7.6z',
      fill: 'url(#metaGrad)',
    })
  ),
  heroImage: facebookAdsImg,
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
      description: 'We architect full-funnel Meta Ads accounts separating cold prospecting (TOF), engagement retargeting (MOF), and high-intent conversion campaigns (BOF) so your budget scales predictably.',
      bullets: ['CBO & ABO budget allocation based on creative winners', 'Click-to-WhatsApp, Instant Forms & Website Sales funnels', 'Clean naming conventions and pixel event prioritization'],
    },
    {
      title: 'Reels & Ad Creative Production',
      description: 'Creative is the #1 lever on Meta today. Our team scripts, shoots, and edits thumb-stopping Instagram Reels, motion graphics, and high-contrast static ads.',
      bullets: ['3-second hook optimization for Reels & Stories', 'Carousel storytelling for multi-product or service showcases', 'Weekly creative refresh to beat ad fatigue'],
    },
    {
      title: 'Advantage+ Shopping & Catalog Ads',
      description: 'For D2C and e-commerce brands, we connect your product catalog to Advantage+ Shopping Campaigns and Dynamic Product Ads to recover abandoned carts automatically.',
      bullets: ['Meta Commerce Manager & product catalog feed sync', 'Dynamic retargeting for ViewContent & AddToCart users', 'ROAS-focused scaling on winning product collections'],
    },
    {
      title: 'Retargeting & Lookalike Audiences',
      description: 'Turn warm website visitors, Instagram engagers, and past customer lists into repeat buyers using layered retargeting and 1%–3% Lookalike audiences.',
      bullets: ['Custom audiences from video viewers & IG profile visitors', 'Lookalike expansion seeded from your best customers', 'Exclusion rules so you never pay twice for converted leads'],
    },
    {
      title: 'Pixel & Conversions API (CAPI)',
      description: 'Accurate tracking is essential after iOS privacy updates. We configure both browser Meta Pixel and server-side Conversions API for reliable attribution.',
      bullets: ['Domain verification & aggregated event measurement', 'Deduplicated PageView, Lead, InitiateCheckout & Purchase events', 'Higher Event Match Quality scores for smarter algorithm learning'],
    },
    {
      title: 'Audience & Competitor Ad Research',
      description: 'We analyze Meta Ad Library competitors, local Hyderabad demographics, and buyer objections before spending a single rupee.',
      bullets: ['Competitor creative & offer benchmarking', 'Geo-radius targeting for local clinics, stores & real estate', 'Interest stacking & broad-targeting validation'],
    },
    {
      title: 'A/B Creative & Hook Testing',
      description: 'Instead of guessing which poster or reel will win, we run structured split tests across hooks, captions, and calls-to-action.',
      bullets: ['Hook-rate & hold-rate video performance analysis', 'Copy testing: problem-agitate-solve vs. social proof', 'Rapidly scaling top 20% winning creatives'],
    },
    {
      title: 'ROAS Reporting & Scaling',
      description: 'Clear weekly breakdowns of ad spend, cost per lead, WhatsApp conversations started, and purchase ROAS — zero vanity metrics.',
      bullets: ['Weekly CPL, CTR, CPM & ROAS performance summaries', 'Lead quality feedback loop with your sales team', 'Controlled vertical & horizontal budget scaling'],
    },
  ],
  processSteps: [
    { icon: FileText, title: 'Account & Pixel Audit', description: 'We inspect your Meta Business Manager, ad account history, Pixel/CAPI setup, and past creatives to uncover tracking gaps and quick wins.' },
    { icon: Target, title: 'Audience & Competitor Research', description: 'We map your ideal customer profile across Hyderabad or pan-India and study competitor ads to craft an irresistible offer angle.' },
    { icon: Layers, title: 'Funnel & Campaign Setup', description: 'We launch structured prospecting and retargeting campaigns optimized for Leads, WhatsApp messages, or Website Purchases.' },
    { icon: Sparkles, title: 'Creative & Reels Production', description: 'Our designers and video editors produce high-converting Reels, carousels, and ad copy tailored to each Meta placement.' },
    { icon: TrendingUp, title: 'Daily ROAS Optimization', description: 'We monitor CPL, frequency, and hook rates daily — cutting losing ad sets fast and shifting budget to top-performing creatives.' },
    { icon: BarChart3, title: 'Reporting & Scaling', description: 'You receive transparent reports on leads, WhatsApp enquiries, and ROAS alongside a clear plan to scale winning campaigns.' },
  ],
  featureCards: [
    { title: 'Hyper-Local & Interest Targeting', description: 'Reach exact Hyderabad neighborhoods, high-income pin codes, or pan-India interest segments with pinpoint Meta audience controls.' },
    { title: 'Reels & Carousel Creatives', description: 'Vertical 9:16 Reels and interactive multi-card carousels built specifically to stop thumbs and drive taps.' },
    { title: 'Pixel & CAPI Tracking', description: 'Clean browser + server-side event tracking so Meta’s algorithm learns faster and reports accurate leads and purchases.' },
    { title: 'Competitor Ad Spy', description: 'Reverse-engineer what offers and visual hooks are working in your niche so your brand stands out immediately.' },
    { title: 'Retargeting Funnels', description: 'Re-engage website visitors, Reels viewers, and Instagram profile engagers with social proof and limited-time offers.' },
    { title: 'Brand Recall & Reach', description: 'Build massive local visibility across Facebook and Instagram so prospects recognize and trust your business before enquiring.' },
  ],
  caseStudies: [
    { industry: 'E-commerce Website', resultBadge: '4.2x ROAS in 60 Days', summary: 'An Indian D2C skincare brand needed profitable scaling. We launched UGC-style Reels paired with Advantage+ Shopping and Dynamic Cart Retargeting, achieving a 4.2x ROAS while cutting CPA by 31%.' },
    { industry: 'Local Business', resultBadge: '180+ WhatsApp Enquiries/Mo', summary: 'A Hyderabad salon & studio wanted consistent weekend bookings. Using 5km radius targeting around Vidyanagar and Click-to-WhatsApp Reels ads, they booked 180+ monthly enquiries.' },
    { industry: 'B2B Company', resultBadge: '35% Lower Cost Per Lead', summary: 'Using Meta Instant Lead Forms with custom qualifying questions, we filtered out casual clicks and delivered sales-ready B2B distributor enquiries at 35% lower CPL.' },
    { industry: 'Healthcare Provider', resultBadge: '2.6x Appointment Growth', summary: 'For a dental & dermatology clinic, doctor-led educational Reels combined with local retargeting grew monthly consultation bookings by 2.6x.' },
    { industry: 'Educational Institution', resultBadge: '650+ Admission Leads', summary: 'Carousel and Reels campaigns showcasing campus placements and student stories generated 650+ verified admission leads during the intake window.' },
  ],
  faqs: [
    { q: 'What is the difference between Meta Ads and boosting a post?', a: 'Boosting a post only optimizes for basic likes or reach with limited targeting. Professional Meta Ads Manager campaigns use conversion objectives (Leads, WhatsApp, Purchases), Pixel/CAPI tracking, A/B creative testing, and retargeting funnels for real ROI.' },
    { q: 'How do Meta Ads management plans work at Maha Digital Hub?', a: 'We offer tailored Meta Ads (Facebook & Instagram) management plans, with full creative + Reels packages also available. Your daily ad spend goes directly to Meta — contact us for a custom plan.' },
    { q: 'Do you create the ad posters and Reels videos too?', a: 'Yes! Our creative team handles static ad designs, carousels, and short-form Reels editing so your campaigns always have fresh, high-converting visuals.' },
    { q: 'Can Meta Ads send leads directly to my WhatsApp?', a: 'Yes. Click-to-WhatsApp campaigns are one of our top-performing setups for Hyderabad local businesses, clinics, and real estate brands.' },
  ],
};
