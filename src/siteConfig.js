/**
 * ============================================================================
 * MAHA DIGITAL HUB — CENTRALIZED SITE CONFIGURATION
 * ============================================================================
 * Edit phone number, WhatsApp number, brand text, and all service prices
 * in this single config object. Changes automatically update across the site.
 */

export const SITE_CONFIG = {
  brand: {
    name: 'Maha Digital Hub',
    shortName: 'MAHA',
    subName: 'DIGITAL HUB',
    tagline: 'We Create Stunning Websites That Grow Your Business',
    subTagline: 'Modern Designs. Powerful Performance. Results That Matter.',
    footerSlogan: 'Turn your ideas into powerful visual stories',
    copyrightYear: '2026',
  },

  contact: {
    phoneDisplay: '9573636632',
    phoneHref: 'tel:+919573636632',
    whatsappNumber: '919573636632',
    whatsappMessage:
      'Hi Maha Digital Hub! I would like to discuss a website / digital marketing project.',
  },

  specialOffer: {
    badge: 'LIMITED OFFER',
    title: 'Complete Business Website Package',
    subtitle:
      'Custom responsive design, mobile optimization, SEO setup, WhatsApp integration & fast launch.',
    originalPrice: '₹20,000',
    offerPrice: '₹12,000',
    features: [
      'Custom Mobile-Responsive Website',
      'SEO-Friendly Clean Architecture',
      'WhatsApp & Call Now Integration',
      'Fast Loading & SSL Security',
      '100% Ownership & Support Included',
    ],
  },

  // Section 3: Website Services Grid (6 cards)
  websiteServices: [
    {
      id: 'custom-design',
      title: 'Custom Website Design',
      description:
        'Beautiful, responsive, user-friendly designs tailored to your brand.',
      accent: 'green', // #22C55E
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce Solutions',
      description:
        'Online stores that are easy to manage and built to convert visitors into buyers.',
      accent: 'orange', // #F97316
    },
    {
      id: 'mobile-responsive',
      title: 'Mobile Responsive',
      description:
        'Optimized for all devices — mobile, tablet, and desktop screens.',
      accent: 'pink', // #EC4899
    },
    {
      id: 'seo-friendly',
      title: 'SEO Friendly',
      description:
        'Built with SEO best practices to help your business rank higher on Google.',
      accent: 'cyan', // #06B6D4
    },
    {
      id: 'web-development',
      title: 'Website Development',
      description:
        'Fast, secure, SEO-friendly code engineered with modern web technologies.',
      accent: 'pink',
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Support',
      description:
        'Ongoing updates and support to keep your website secure and running smoothly.',
      accent: 'green',
    },
  ],

  // Section 5: Full Services & Pricing
  pricingPackages: [
    {
      id: 'website-special',
      title: 'Business Website',
      badge: 'LIMITED OFFER',
      originalPrice: '₹20,000',
      price: '₹12,000',
      period: 'one-time',
      highlighted: true,
      accent: 'green',
      features: [
        'Custom responsive design',
        'Mobile & SEO optimized',
        'WhatsApp & Call integration',
        'Support included',
      ],
    },
    {
      id: 'gmb-profile',
      title: 'Google My Business Profile',
      price: '₹5,000',
      period: 'one-time',
      accent: 'cyan',
      features: [
        'Complete profile setup & verification',
        'Local SEO keyword optimization',
        'Service catalog & photo branding',
      ],
    },
    {
      id: 'social-media',
      title: 'Social Media Management',
      price: '₹12,000',
      period: '/ month',
      accent: 'pink',
      features: [
        '20 posts',
        '5 AI videos',
        'Direct shoot and editing',
      ],
    },
    {
      id: 'video-editing',
      title: 'Video Editing',
      price: '₹25,000',
      period: 'package',
      accent: 'orange',
      features: [
        '10 reels including editing',
        'Hooks, captions & color grading',
        'Platform-ready vertical exports',
      ],
    },
    {
      id: 'meta-ads',
      title: 'Meta Ads (Facebook & Instagram)',
      pricePrefix: 'Starting from',
      price: '₹3,000',
      period: 'campaign setup',
      accent: 'pink',
      features: [
        'Audience & geo-targeting setup',
        'Ad creative & copywriting guidance',
        'Lead generation & pixel tracking',
      ],
    },
    {
      id: 'google-ads',
      title: 'Google Ads',
      price: '₹5,000',
      period: 'campaign setup',
      accent: 'cyan',
      features: [
        'High-intent search keyword setup',
        'Conversion & call tracking',
        'Ad copy & landing alignment',
      ],
    },
    {
      id: 'linkedin-opt',
      title: 'LinkedIn Profile Optimization',
      price: '₹5,000',
      period: 'one-time',
      accent: 'green',
      features: [
        'Headline, banner & about rewrite',
        'Authority & keyword positioning',
        'Lead-ready profile structure',
      ],
    },
  ],

  // Section 6: Portfolio Highlights
  portfolioItems: [
    {
      title: 'D2C Fashion & Apparel Store',
      category: 'E-Commerce Website',
      metric: '3.2x Faster Load',
      description:
        'High-converting online store with mobile-first product pages, UPI checkout, and instant WhatsApp order support.',
      accent: 'cyan',
    },
    {
      title: 'Local Clinic & Diagnostics Hub',
      category: 'Custom Website + GMB',
      metric: '#1 Local Maps Pack',
      description:
        'Appointment booking website paired with Google My Business optimization for steady daily patient calls.',
      accent: 'green',
    },
    {
      title: 'Luxury Real Estate & Interiors',
      category: 'Website + Meta Ads + Reels',
      metric: '10+ Reels & Lead Funnel',
      description:
        'Dark editorial brand showcase backed by high-retention Instagram Reels and targeted Meta lead campaigns.',
      accent: 'pink',
    },
  ],

  // Section 7: Why Choose Us Strip
  whyChooseUs: [
    {
      id: 'fast',
      title: 'Fast Loading',
      description: 'Lightweight code built for instant page loads on mobile networks.',
      accent: 'cyan',
    },
    {
      id: 'secure',
      title: 'Secure & Reliable',
      description: 'SSL-ready, clean architecture with dependable uptime.',
      accent: 'green',
    },
    {
      id: 'seo',
      title: 'SEO Optimized',
      description: 'Structured headings, meta tags, and schema for Google visibility.',
      accent: 'orange',
    },
    {
      id: 'support',
      title: 'Support Included',
      description: 'Direct founder assistance on phone & WhatsApp whenever you need.',
      accent: 'pink',
    },
  ],
};
