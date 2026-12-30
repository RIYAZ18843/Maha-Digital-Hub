/**
 * Common site-wide data: Brand metadata, route titles, primary navigation,
 * footer link columns, and shared service option groups.
 */

export const BRAND_INFO = {
  name: 'Maha Digital Hub',
  phoneDisplay: '+91 9573636632',
  phoneRaw: '9573636632',
  phoneHref: 'tel:+919573636632',
  whatsappHref: 'https://wa.me/919573636632',
  email: 'hello@mahadigitalhub.com',
  emailHref: 'mailto:hello@mahadigitalhub.com',
  location: 'Vidyanagar, Hyderabad, Telangana',
  shortLocation: 'Vidyanagar, Hyderabad',
  officeHours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  instagramHref: 'https://instagram.com/mahaaa_digital_hub',
  linkedinHref: 'https://linkedin.com',
  xHref: 'https://x.com',
  copyrightYear: '2026',
};

export const ROUTE_TITLES = {
  '/': 'Maha Digital Hub — Custom Websites, E-Commerce & Digital Marketing',
  '/work': 'Concept Work | Maha Digital Hub',
  '/case-study': 'Éloraine de Lys Case Study | Maha Digital Hub',
  '/services': 'Services | Maha Digital Hub',
  '/services/google-ads': 'Google Ads Agency in Hyderabad | Maha Digital Hub',
  '/services/meta-ads': 'Meta Ads (Facebook & Instagram) Agency in Hyderabad | Maha Digital Hub',
  '/process': 'Process | Maha Digital Hub',
  '/about': 'About | Maha Digital Hub',
  '/careers': 'Careers | Maha Digital Hub',
  '/blog': 'Blog | Maha Digital Hub',
  '/login': 'Log in | Maha Digital Hub',
  '/signup': 'Sign up | Maha Digital Hub',
  '/architecture': 'How I Build | Maha Digital Hub',
  '/contact': 'Start a Project | Maha Digital Hub',
  '/privacy': 'Privacy Policy | Maha Digital Hub',
  '/terms': 'Terms of Service | Maha Digital Hub',
  '/refund': 'Refund Policy | Maha Digital Hub',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    dropdown: [
      {
        label: 'Digital Marketing',
        href: '/services',
        subItems: [
          { label: 'Meta Ads (Facebook & Instagram)', href: '/services/meta-ads' },
          { label: 'Google Ads', href: '/services/google-ads' },
          { label: 'Lead Generation', href: '/services/lead-generation' },
          { label: 'Social Media Marketing', href: '/services/social-media-marketing' },
          { label: 'Search Engine Optimization (SEO)', href: '/services/seo' },
          { label: 'Social Media Management', href: '/services/social-media-management' },
          { label: 'Video Editing', href: '/services/video-editing' },
          { label: 'Content Marketing', href: '/services/content-marketing' },
          { label: 'LinkedIn Profile Optimization', href: '/services/linkedin-optimization' },
        ],
      },
      {
        label: 'Web Solutions',
        href: '/services',
        subItems: [
          { label: 'Web Designing', href: '/services/web-designing' },
          { label: 'Web Development', href: '/services/web-development' },
          { label: 'E-Commerce Website', href: '/services/ecommerce-website' },
          { label: 'Custom CMS Websites', href: '/services/custom-cms' },
        ],
      },
      { label: 'Branding', href: '/services/branding' },
      { label: 'Influencer Marketing', href: '/services/influencer-marketing' },
    ],
  },
  {
    label: 'Portfolio',
    href: '/work',
    dropdown: [
      { label: 'Website', href: '/work' },
      { label: 'Clientele', href: '/work' },
      { label: 'Testimonials', href: '/work' },
      { label: 'Case Studies', href: '/case-study' },
    ],
  },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'WHAT WE BUILD',
    links: [
      { label: 'Business & Store Sites', path: '/services' },
      { label: 'E-Commerce Websites', path: '/services' },
      { label: 'Custom Web Apps', path: '/services' },
      { label: 'Portfolio Websites', path: '/work' },
      { label: 'SEO & Local Maps', path: '/services' },
    ],
  },
  {
    title: 'DIGITAL MARKETING',
    links: [
      { label: 'Google Ads & PPC', path: '/services/google-ads' },
      { label: 'Meta Ads (FB & IG)', path: '/services/meta-ads' },
      { label: 'Social Media Management', path: '/services/social-media-management' },
      { label: 'Reels & Video Editing', path: '/services/video-editing' },
      { label: 'Google My Business', path: '/services/seo' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'Our Work', path: '/work' },
      { label: 'About Us', path: '/about' },
      { label: 'Careers', path: '/careers' },
      { label: 'Blog', path: '/blog' },
    ],
  },
  {
    title: 'CONTACT',
    links: [
      { label: 'Call Support Now', href: 'tel:+919573636632' },
      {
        label: 'WhatsApp Desk',
        href: 'https://wa.me/919573636632',
        external: true,
      },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Email Us', href: 'mailto:hello@mahadigitalhub.com' },
    ],
  },
];
