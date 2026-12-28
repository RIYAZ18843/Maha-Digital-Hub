import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import websiteDesignImg from '../assets/carousel/website-design.jpg';
import facebookAdsImg from '../assets/carousel/facebook-ads.jpg';
import googleAdsImg from '../assets/carousel/google-ads.jpg';
import paidAdsImg from '../assets/carousel/paid-ads.jpg';
import socialMediaImg from '../assets/carousel/social-media.jpg';
import gmbProfileImg from '../assets/carousel/gmb-profile.jpg';
import videoEditingImg from '../assets/carousel/video-editing.jpg';

const AGENCY_CARDS = [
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

const HERO_SLIDES = [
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

const TOTAL_CARDS = AGENCY_CARDS.length;
const PITCH = 196;
const LOOP_LEN = TOTAL_CARDS * PITCH; // 1960u seamless loop
const AUTO_SPEED = 50; // 50u/sec right -> left

function roundedQuadPath(w, hL, hR, yOffsetL, yOffsetR, r) {
  const x0 = 0;
  const x1 = w;
  const tlY = yOffsetL;
  const blY = yOffsetL + hL;
  const trY = yOffsetR;
  const brY = yOffsetR + hR;

  const rad = Math.min(r, w * 0.4, Math.min(hL, hR) * 0.4);
  const slopeTop = (trY - tlY) / w;
  const slopeBot = (brY - blY) / w;

  return [
    `M ${x0 + rad} ${tlY + slopeTop * rad}`,
    `L ${x1 - rad} ${trY - slopeTop * rad}`,
    `Q ${x1} ${trY} ${x1} ${trY + rad}`,
    `L ${x1} ${brY - rad}`,
    `Q ${x1} ${brY} ${x1 - rad} ${brY - slopeBot * rad}`,
    `L ${x0 + rad} ${blY + slopeBot * rad}`,
    `Q ${x0} ${blY} ${x0} ${blY - rad}`,
    `L ${x0} ${tlY + rad}`,
    `Q ${x0} ${tlY} ${x0 + rad} ${tlY + slopeTop * rad}`,
    'Z',
  ].join(' ');
}

export default function Hero({ onNavigate }) {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    const section = sectionRef.current;
    if (!carousel || !section) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cards = [];

    // Build 10 curved cards with agency service images
    carousel.innerHTML = '';
    for (let i = 0; i < TOTAL_CARDS; i++) {
      const itemData = AGENCY_CARDS[i];

      const card = document.createElement('div');
      card.style.position = 'absolute';
      card.style.top = '0';
      card.style.left = '0';
      card.style.overflow = 'hidden';
      card.style.background = '#E0E7FF';
      card.style.willChange = 'transform, width, height, clip-path';

      const media = document.createElement('div');
      media.style.position = 'relative';
      media.style.width = '100%';
      media.style.height = '100%';
      media.style.overflow = 'hidden';

      const img = document.createElement('img');
      img.src = itemData.src;
      img.alt = itemData.title;
      img.decoding = 'async';
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      img.style.pointerEvents = 'none';
      media.appendChild(img);

      // Subtle frosted service badge at bottom-left
      const labelPill = document.createElement('div');
      labelPill.style.position = 'absolute';
      labelPill.style.left = '10px';
      labelPill.style.bottom = '10px';
      labelPill.style.padding = '4px 10px';
      labelPill.style.borderRadius = '999px';
      labelPill.style.background = 'rgba(10, 19, 34, 0.68)';
      labelPill.style.backdropFilter = 'blur(8px)';
      labelPill.style.webkitBackdropFilter = 'blur(8px)';
      labelPill.style.color = '#FFFFFF';
      labelPill.style.fontSize = '11px';
      labelPill.style.fontWeight = '600';
      labelPill.style.letterSpacing = '-0.01em';
      labelPill.style.pointerEvents = 'none';
      labelPill.style.zIndex = '3';
      labelPill.textContent = itemData.title;

      card.appendChild(media);
      card.appendChild(labelPill);
      carousel.appendChild(card);

      cards.push({ el: card, baseIndex: i });
    }

    const clock = document.documentElement.animate(
      [{ opacity: 1 }, { opacity: 1 }],
      { duration: 1e9, fill: 'forwards' }
    );

    let dragOffset = 0;
    let velocity = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastMoveTime = 0;
    let lastFrameClock = 0;
    let rafId = 0;

    function getUnitPx() {
      if (window.innerWidth <= 820) {
        return window.innerWidth / 640;
      }
      return Math.min(window.innerWidth / 1440, 1);
    }

    const onPointerDown = (e) => {
      isDragging = true;
      carousel.style.cursor = 'grabbing';
      carousel.setPointerCapture(e.pointerId);
      lastPointerX = e.clientX;
      lastMoveTime = performance.now();
      velocity = 0;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const now = performance.now();
      const u = getUnitPx();
      const dxU = (e.clientX - lastPointerX) / u;
      const dt = Math.max((now - lastMoveTime) / 1000, 0.001);
      dragOffset += dxU;
      velocity = dxU / dt;
      lastPointerX = e.clientX;
      lastMoveTime = now;
    };

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      carousel.style.cursor = 'grab';
      if (e && carousel.hasPointerCapture(e.pointerId)) {
        carousel.releasePointerCapture(e.pointerId);
      }
    };

    carousel.addEventListener('pointerdown', onPointerDown);
    carousel.addEventListener('pointermove', onPointerMove);
    carousel.addEventListener('pointerup', endDrag);
    carousel.addEventListener('pointercancel', endDrag);

    function renderCarousel() {
      const nowClock = clock.currentTime || 0;
      const dt = lastFrameClock ? (nowClock - lastFrameClock) / 1000 : 0;
      lastFrameClock = nowClock;

      const u = getUnitPx();
      const isMobile = window.innerWidth <= 820;
      const scale = isMobile ? 0.62 : 1;

      if (!reducedMotion && !isDragging) {
        dragOffset -= AUTO_SPEED * dt;
        if (Math.abs(velocity) > 0.5) {
          dragOffset += velocity * dt;
          velocity *= Math.pow(0.05, dt);
        } else {
          velocity = 0;
        }
      }

      const normSpan = 706;

      for (let i = 0; i < cards.length; i++) {
        const item = cards[i];

        let raw = (item.baseIndex * PITCH + dragOffset) % LOOP_LEN;
        if (raw < 0) raw += LOOP_LEN;
        const t = raw - LOOP_LEN / 2;

        const tRatio = t / normSpan;
        const x = 720 + t * (1 + 0.083 * tRatio * tRatio);

        const d = Math.abs(x - 720) / normSpan;
        const w = 170 + 48 * d * d;

        const xL = x - w / 2;
        const xR = x + w / 2;
        const qL = Math.abs(xL - 720) / normSpan;
        const qR = Math.abs(xR - 720) / normSpan;

        const hL = 280 + 92 * Math.pow(qL, 2.6);
        const hR = 280 + 92 * Math.pow(qR, 2.6);
        const maxH = Math.max(hL, hR);

        const cy = 195 - 12 * d * d;
        const topY = cy - maxH / 2;
        const yOffsetL = (maxH - hL) / 2;
        const yOffsetR = (maxH - hR) / 2;

        const drawX = isMobile ? (x - 720) * scale + 320 - (w * scale) / 2 : xL;
        const drawY = isMobile ? 125 - (maxH * scale) / 2 : topY;

        const wPx = w * u * scale;
        const maxHPx = maxH * u * scale;
        const hLPx = hL * u * scale;
        const hRPx = hR * u * scale;
        const yOffLPx = yOffsetL * u * scale;
        const yOffRPx = yOffsetR * u * scale;
        const radPx = 15 * u * scale;

        item.el.style.width = `${wPx}px`;
        item.el.style.height = `${maxHPx}px`;
        item.el.style.transform = `translate3d(${drawX * u}px, ${drawY * u}px, 0)`;
        item.el.style.clipPath = `path('${roundedQuadPath(
          wPx,
          hLPx,
          hRPx,
          yOffLPx,
          yOffRPx,
          radPx
        )}')`;
      }

      rafId = requestAnimationFrame(renderCarousel);
    }

    rafId = requestAnimationFrame(renderCarousel);

    // One-time Web Animations entrance for strokes
    if (!reducedMotion) {
      section.querySelectorAll('.reel-doodle-stroke').forEach((path, idx) => {
        const len = path.getTotalLength ? path.getTotalLength() : 120;
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
        path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
          duration: 550,
          delay: 500 + idx * 90,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        });
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      clock.cancel();
      carousel.removeEventListener('pointerdown', onPointerDown);
      carousel.removeEventListener('pointermove', onPointerMove);
      carousel.removeEventListener('pointerup', endDrag);
      carousel.removeEventListener('pointercancel', endDrag);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-indigo-100/80 bg-gradient-to-br from-[#F5F7FF] via-[#F8FAFF] to-[#EBF0FF] pt-8 pb-14 sm:pt-10 sm:pb-16"
    >
      {/* Soft tinted radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(79,70,229,0.08),transparent_50%),radial-gradient(ellipse_at_82%_48%,rgba(30,94,255,0.10),transparent_52%)]"
      />
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.28 } }}
            className="flex min-h-[210px] w-full flex-col items-center justify-center sm:min-h-[245px]"
          >
            {/* 1 & 2. Headline (Line 1 then Line 2 step by step) */}
            <h1
              className="text-center font-bold text-[#0A1322] text-[clamp(34px,7.5vw,76px)] leading-[1.06]"
              style={{ fontFamily: "'Inter Tight', 'Inter', sans-serif" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, delay: 0.14, ease: 'easeOut' }}
                className="block tracking-[-0.035em]"
              >
                {currentSlide.line1}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, delay: 0.28, ease: 'easeOut' }}
                className="block tracking-[-0.022em]"
              >
                {currentSlide.line2Prefix}{' '}
                <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#7C3AED] bg-clip-text text-transparent">
                  {currentSlide.line2Highlight}
                </span>
              </motion.span>
            </h1>

            {/* 4. Subline + Doodles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.42, ease: 'easeOut' }}
              className="relative mt-5 w-full max-w-[1100px] text-center"
            >
              {/* "//" Doodle */}
              <svg
                className="pointer-events-none absolute left-[12%] -top-4 hidden h-8 w-9 md:block"
                viewBox="0 0 40 38"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="reel-doodle-stroke"
                  d="M6 31L18 7"
                  stroke="#4F46E5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  className="reel-doodle-stroke"
                  d="M19 31L31 7"
                  stroke="#4F46E5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mx-auto max-w-[620px] text-[15.5px] leading-[1.52] text-[#4B5563] sm:text-[19.5px]">
                {currentSlide.subline}
              </p>

              {/* "Scale your brand fast" Note + Curving Arrow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[2%] -top-16 hidden w-[140px] md:block"
              >
                <div
                  className="rotate-[16deg] text-center text-[27px] font-semibold leading-[25px] text-[#4F46E5]"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Scale your
                  <br />
                  brand fast
                </div>
                <svg
                  className="mt-2 ml-2 h-[88px] w-[116px]"
                  viewBox="0 0 124 96"
                  fill="none"
                >
                  <path
                    className="reel-doodle-stroke"
                    d="M10 12C54 6 108 18 104 46C101 66 84 74 72 80"
                    stroke="#4F46E5"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <path
                    className="reel-doodle-stroke"
                    d="M78 68L70 81L85 83"
                    stroke="#4F46E5"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Curved Agency Services Carousel */}
      <div
        ref={carouselRef}
        className="relative mx-auto mt-6 h-[250px] w-full max-w-[1440px] cursor-grab select-none touch-pan-y md:h-[395px]"
        aria-label="Maha Digital Hub agency services showcase"
      />

      {/* Bottom CTA + "Zero cost" Note */}
      <div className="relative mx-auto mt-5 flex items-center justify-center">
        {/* "Free quote" Note + Arrow */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mr-3 hidden items-center md:flex"
        >
          <span
            className="-rotate-[24deg] text-[27px] font-semibold text-[#4F46E5]"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            Free quote
          </span>
          <svg
            className="-mt-4 ml-1 h-[34px] w-[52px]"
            viewBox="0 0 52 34"
            fill="none"
          >
            <path
              className="reel-doodle-stroke"
              d="M6 12C18 22 32 24 44 21"
              stroke="#4F46E5"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              className="reel-doodle-stroke"
              d="M36 14L46 21L38 28"
              stroke="#4F46E5"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Dashed Ring + Start a Project Pill */}
        <div className="flex h-[74px] w-[198px] items-center justify-center rounded-full border-[1.5px] border-dashed border-[#4F46E5]/45">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="inline-flex h-[58px] w-[180px] items-center justify-center rounded-full bg-gradient-to-r from-[#4F46E5] to-[#1E5EFF] text-[16.5px] font-medium tracking-[-0.01em] text-white shadow-[0_10px_28px_-6px_rgba(79,70,229,0.45)] transition-transform hover:scale-[1.03] hover:opacity-95"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
}
