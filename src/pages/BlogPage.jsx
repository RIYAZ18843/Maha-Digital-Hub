import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Clock } from 'lucide-react';
import websiteDesignImg from '../assets/carousel/website-design.jpg';
import facebookAdsImg from '../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../assets/carousel/google-ads.jpg';
import paidAdsImg from '../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../assets/carousel/social-media.jpg';
import gmbProfileImg from '../assets/carousel/gmb-profile.jpg';
import videoEditingImg from '../assets/carousel/video-editing.jpg';

const CATEGORIES = [
  'All',
  'Digital Marketing',
  'Website',
  'Google Ads',
  'SEO',
  'Social Media Marketing',
  'E-Commerce',
  'Digital Marketing Strategy',
];

const BLOG_POSTS = [
  {
    id: 1,
    title: 'Is SEO Dead or Just Changing? Guide by Maha Digital Hub',
    category: 'SEO',
    date: 'Dec 2026',
    readTime: '5 min read',
    image: googleAdsImg,
    excerpt:
      "The way people search for information has changed forever. Millions of users now turn to AI-powered tools like ChatGPT, Google's AI Overviews, and Perplexity to get direct, conversational answers; bypassing traditional search results entirely.",
    fullText:
      'Search Engine Optimization is not dead—it is evolving into Answer Engine & AI Search Optimization. Brands that combine fast technical foundations, structured schema, authoritative local signals, and high-intent content continue to capture the highest-converting organic traffic in 2026.',
  },
  {
    id: 2,
    title: 'What is an SEO Service? Services & Benefits Explained',
    category: 'SEO',
    date: 'Dec 2026',
    readTime: '6 min read',
    image: gmbProfileImg,
    excerpt:
      'Understanding how technical SEO, on-page keyword optimization, and local search authority work together to bring steady, compounding organic leads to your business without paying for every single click.',
    fullText:
      'A complete SEO service covers technical speed, mobile responsiveness, keyword-mapped landing pages, Google Business Profile optimization, and quality backlink building—turning your website into a 24/7 inbound lead engine.',
  },
  {
    id: 3,
    title: 'ChatGPT SEO Strategies: How to Rank in AI Search Results',
    category: 'Digital Marketing Strategy',
    date: 'Dec 2026',
    readTime: '5 min read',
    image: paidAdsImg,
    excerpt:
      'Learn how to structure your brand pages, FAQs, and entity signals so AI assistants and Google AI Overviews cite your business when customers ask for top local recommendations.',
    fullText:
      'Ranking in AI search requires clear entity authority, concise direct answers, verified reviews on Google Business Profile, and structured product/service pages that large language models can confidently reference.',
  },
  {
    id: 4,
    title: 'How AI in Digital Marketing is Transforming Businesses in 2026',
    category: 'Digital Marketing',
    date: 'Nov 2026',
    readTime: '4 min read',
    image: videoEditingImg,
    excerpt:
      'The digital landscape has never evolved faster. In 2026, artificial intelligence is no longer a futuristic concept; it is the engine powering the most successful marketing strategies across the globe.',
    fullText:
      'From AI-assisted short-form reels and automated ad creative testing to predictive audience targeting, Maha Digital Hub helps businesses adopt practical AI workflows that save time and multiply ROI.',
  },
  {
    id: 5,
    title: 'Top Digital Marketing Experts in Hyderabad',
    category: 'Digital Marketing',
    date: 'Nov 2026',
    readTime: '5 min read',
    image: socialMediaImg,
    excerpt:
      'Businesses need a strong online presence to stay competitive and attract potential customers in the digital marketplace. From search engine visibility to social media engagement, every aspect matters.',
    fullText:
      'Choosing a hands-on agency in Hyderabad means working directly with specialists in Meta Ads, Google Ads, SEO, and custom web engineering—ensuring transparent reporting and measurable growth.',
  },
  {
    id: 6,
    title: 'Top Google Ads Agency in India',
    category: 'Google Ads',
    date: 'Nov 2026',
    readTime: '4 min read',
    image: googleAdsImg,
    excerpt:
      'Businesses need effective digital advertising strategies to attract customers, generate leads, and increase sales in the competitive online marketplace. Google Ads is one of the most powerful platforms.',
    fullText:
      'High-performing Google Ads campaigns rely on tight keyword intent, negative keyword hygiene, compelling ad copy, and fast custom landing pages built to convert mobile visitors immediately.',
  },
  {
    id: 7,
    title: 'Social Media Marketing Experts in Hyderabad',
    category: 'Social Media Marketing',
    date: 'Oct 2026',
    readTime: '5 min read',
    image: facebookAdsImg,
    excerpt:
      'Social media has become one of the most powerful platforms for businesses to connect with customers, build brand awareness, and increase online engagement.',
    fullText:
      'With consistent monthly reels, thumb-stopping carousels, and targeted Meta ad funnels, local brands in Hyderabad can build trust and turn daily views into direct WhatsApp enquiries.',
  },
  {
    id: 8,
    title: 'What are the Different Types of Keywords in Google Ads?',
    category: 'Google Ads',
    date: 'Oct 2026',
    readTime: '6 min read',
    image: paidAdsImg,
    excerpt:
      'Keywords are one of the most important elements of a successful Google Ads campaign. They help Google understand when and where your ads should appear based on user searches.',
    fullText:
      'Mastering Exact Match, Phrase Match, and Broad Match—paired with disciplined negative keyword lists—prevents wasted ad spend and focuses your budget on ready-to-buy customers.',
  },
  {
    id: 9,
    title: 'Best Website Development Services in Hyderabad',
    category: 'Website',
    date: 'Oct 2026',
    readTime: '5 min read',
    image: websiteDesignImg,
    excerpt:
      "In today's competitive digital landscape, having a professionally developed website is no longer optional for businesses. A website serves as your online storefront and trust anchor.",
    fullText:
      'A custom-coded website loads in under a second, ranks cleaner on Google, integrates directly with WhatsApp and Razorpay/UPI, and gives you 100% ownership without bloated monthly plugins.',
  },
  {
    id: 10,
    title: 'AI-Powered Web & E-Commerce Development in Hyderabad',
    category: 'E-Commerce',
    date: 'Sep 2026',
    readTime: '5 min read',
    image: websiteDesignImg,
    excerpt:
      'In a rapidly evolving digital landscape, businesses need websites that do more than simply display information. Modern customers expect fast, personalized experiences and seamless checkout.',
    fullText:
      'From 1-tap mobile variant selectors to automated order notifications and clean admin dashboards, modern e-commerce storefronts built by Maha Digital Hub are engineered for conversion.',
  },
  {
    id: 11,
    title: 'How Google My Business Helps Local SEO Growth',
    category: 'SEO',
    date: 'Sep 2026',
    readTime: '4 min read',
    image: gmbProfileImg,
    excerpt:
      'As online competition continues to grow, businesses need strong local visibility to attract potential customers and stay ahead in Google Maps and local search results.',
    fullText:
      'Optimizing your Google Business Profile with accurate categories, geo-tagged photos, weekly updates, and consistent 5-star review responses drives immediate phone calls and walk-ins.',
  },
  {
    id: 12,
    title: 'Affordable SEO & Growth Packages in Hyderabad',
    category: 'Digital Marketing Strategy',
    date: 'Sep 2026',
    readTime: '5 min read',
    image: socialMediaImg,
    excerpt:
      "In today's hyper-competitive digital landscape, having a strong online presence is essential. Whether you run a local startup or an established enterprise, appearing on page one transforms leads.",
    fullText:
      'Transparent Indian Rupee pricing lets growing businesses start with a high-converting website, GMB optimization, or targeted Meta & Google Ads without agency bloat.',
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      {/* ================================================================
          1. HEADER & INTRO
         ================================================================ */}
      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          <h1
            className="text-3xl font-extrabold tracking-[-0.025em] text-[#0A1322] sm:text-5xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Digital Marketing{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#4F46E5] bg-clip-text text-transparent">
              Blogs
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-[1.75] text-[#4B5563]">
            Welcome to the <strong>Maha Digital Hub</strong> Blog, your go-to
            source for the latest tips, trends, and strategies in web design,
            SEO, AI in digital marketing, and branding. Here, we share expert
            insights, success stories, and practical advice to help businesses
            grow online.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] text-white shadow-sm'
                      : 'border border-indigo-200/80 bg-white text-[#1E293B] hover:border-[#4F46E5] hover:text-[#4F46E5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          2. BLOG CARDS GRID (3 COLUMNS)
         ================================================================ */}
      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-lg shadow-indigo-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#4F46E5] shadow-xs backdrop-blur-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 pb-2">
                    <div className="flex items-center gap-3 text-[11.5px] font-medium text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2
                      className="mt-2.5 text-lg font-bold leading-snug text-[#0A1322]"
                      style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                    >
                      {post.title}
                    </h2>

                    <p className="mt-3 text-[13.5px] leading-[1.7] text-[#4B5563]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pt-3 pb-6">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-4 py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90"
                  >
                    <span>Read More &raquo;</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination Bar */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg px-3 py-1.5 text-slate-500 hover:text-[#4F46E5]"
            >
              &laquo; Previous
            </button>
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                  currentPage === num
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#0A1322] hover:bg-indigo-50 hover:text-[#4F46E5]'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
              className="rounded-lg px-3 py-1.5 text-slate-500 hover:text-[#4F46E5]"
            >
              Next &raquo;
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. ARTICLE READER MODAL
         ================================================================ */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-[#0A1322] shadow-md hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/8] w-full overflow-hidden bg-slate-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-[#4F46E5]">
                {activePost.category} · {activePost.date}
              </span>
              <h3
                className="mt-3 text-2xl font-extrabold text-[#0A1322]"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                {activePost.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#4B5563]">
                {activePost.excerpt}
              </p>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4B5563]">
                {activePost.fullText}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
