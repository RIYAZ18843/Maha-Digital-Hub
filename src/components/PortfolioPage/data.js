export const SIZES = ['XS', 'S', 'M', 'L'];
export const CONSULT_SLOTS = ['10:00', '11:30', '15:00'];

export const CAFE_MENU = [
  { name: 'Filter coffee', price: '₹180' },
  { name: 'Cardamom bun', price: '₹160' },
  { name: 'Cortado', price: '₹220' },
  { name: 'Sourdough toast', price: '₹260' },
];

export const PRODUCTS_LIST = [
  { name: 'The Éloraine Coat', meta: 'Camel · XS–XL', price: '₹18,400', status: 'Live' },
  { name: 'Silk Slip Dress', meta: 'Ivory · XS–L', price: '₹12,900', status: 'Live' },
  { name: 'Cashmere Scarf', meta: 'Oat · One size', price: '₹6,200', status: 'Draft' },
];

export const ORDERS_LIST = [
  { id: '#EL-1042', customer: 'Ananya R.', total: '₹24,600', status: 'Paid' },
  { id: '#EL-1041', customer: 'James W.', total: '₹18,400', status: 'Shipped' },
  { id: '#EL-1040', customer: 'Meera K.', total: '₹12,900', status: 'To pack' },
  { id: '#EL-1039', customer: 'Lena F.', total: '₹31,300', status: 'Paid' },
];

export const PORTFOLIO_TRACKS = [
  {
    index: '01 · BUSINESS OWNERS',
    timeline: '7–14 days',
    title: 'Business websites',
    description:
      'For clinics, consultants, cafés, and service businesses that need a credible site that wins enquiries.',
    bullets: [
      'Mobile-first custom pages with fast load times',
      'Booking calendar, WhatsApp, and email routing',
      'Easy-to-edit CMS + recorded handover walkthrough',
    ],
    ctaLabel: 'See business websites',
    ctaHref: '/services',
    terms: 'Clear milestones & full ownership',
  },
  {
    index: '02 · STARTUP FOUNDERS',
    timeline: '2–4 weeks',
    title: 'Startup MVPs & Stores',
    description:
      'For founders shipping a working v1 product or custom D2C storefront without hiring a full team.',
    bullets: [
      'Auth, Turso/Postgres database, and core workflows',
      'Customer dashboard + custom admin panel',
      'Stripe or Razorpay / UPI checkout integration',
    ],
    ctaLabel: 'See MVPs & stores',
    ctaHref: '/services',
    terms: 'Structured milestone delivery',
  },
];

export const CATALOG_ITEMS = [
  { name: 'The Éloraine Coat', meta: 'Camel wool · XS–XL', price: '₹18,400' },
  { name: 'The Slip Dress', meta: 'Ivory silk · XS–L', price: '₹12,900' },
  { name: 'The Scarf', meta: 'Oat cashmere · One size', price: '₹6,200' },
  { name: 'The Trench', meta: 'Stone cotton · XS–XL', price: '₹21,700' },
];

export const ADMIN_TABS = [
  {
    id: 'products',
    label: 'Products list',
    heading: 'Catalog & low-stock alerts',
    metrics: [
      { label: 'Live', value: '19' },
      { label: 'Low stock', value: '3' },
      { label: 'Drafts', value: '5' },
    ],
    detail: 'The Trench · Stone cotton · ₹21,700 · 5 in stock',
  },
  {
    id: 'create',
    label: 'Create product',
    heading: 'Structured variant & SKU builder',
    metrics: [
      { label: 'Sizes', value: 'XS–XL' },
      { label: 'Tax class', value: 'GST 12%' },
      { label: 'Status', value: 'Validated' },
    ],
    detail: 'Automatic slug generation, image optimization & price validation.',
  },
  {
    id: 'orders',
    label: 'Order detail',
    heading: 'Webhook-verified order timeline',
    metrics: [
      { label: 'Payment', value: 'Captured' },
      { label: 'Method', value: 'UPI / Card' },
      { label: 'Fulfillment', value: 'Ready' },
    ],
    detail: 'Order #EL-1042 · Ananya R. · ₹24,600 · Automated invoice sent.',
  },
  {
    id: 'cms',
    label: 'CMS edit',
    heading: 'Zero-deploy editorial updates',
    metrics: [
      { label: 'Hero banner', value: 'Published' },
      { label: 'Lookbook', value: '24 items' },
      { label: 'SEO Meta', value: '100/100' },
    ],
    detail: 'Edit seasonal copy, banners, and shipping thresholds directly.',
  },
];

export const SANDBOX_PRODUCTS = [
  { id: 'coat', name: 'Structured Cashmere-Wool Coat', price: 240 },
  { id: 'shirt', name: 'Draped Mulberry Silk Shirt', price: 135 },
];

export const CASE_BUILD_NOTES = [
  {
    title: 'Next.js App Router',
    desc: 'Server-rendered catalog pages with static edge caching and zero unused client JavaScript.',
  },
  {
    title: 'Edge database & API',
    desc: 'Turso / Postgres inventory validation so stock counts stay atomic during simultaneous checkouts.',
  },
  {
    title: 'Clean checkout flow',
    desc: 'Webhook-verified Stripe and Razorpay / UPI sessions with automated PDF invoice generation.',
  },
];
