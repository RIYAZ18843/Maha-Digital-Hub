import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import mahaLogo from '../assets/maha-logo.svg';

const NAV_ITEMS = [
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

export default function Navbar({ onNavigate, currentPath = '/' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [activeSubMenu, setActiveSubMenu] = useState('Digital Marketing');
  const navRef = useRef(null);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/70 shadow-[0_6px_24px_-4px_rgba(15,23,42,0.06)]"
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-9">
        {/* Left: Maha Digital Hub Logo & Name */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-2.5 text-[#0A1322] focus:outline-none shrink-0"
          aria-label="Maha Digital Hub home"
        >
          <img
            src={mahaLogo}
            alt="Maha Digital Hub logo"
            className="h-10 w-10 object-contain transition-transform duration-200 hover:scale-105"
          />
          <span className="text-[18px] sm:text-[19.5px] font-bold tracking-[-0.025em] text-[#0A1322] whitespace-nowrap">
            Maha <span className="font-semibold text-[#4F46E5]">Digital Hub</span>
          </span>
        </a>

        {/* Center: Home, About Us, Services v, Portfolio v, Careers, Blog, Contact Us */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === currentPath;

            if (item.dropdown) {
              const isOpen = openDropdown === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    setOpenDropdown(item.label);
                    if (item.label === 'Services') {
                      setActiveSubMenu('Digital Marketing');
                    }
                  }}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(isOpen ? null : item.label)
                    }
                    className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                      isOpen || isActive
                        ? 'text-[#4F46E5]'
                        : 'text-[#1E293B] hover:text-[#4F46E5]'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-1 z-50">
                      <div className="relative w-60 rounded-xl border border-slate-200/90 bg-white py-2 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.16)]">
                        {item.dropdown.map((sub) => {
                          const hasSub = Boolean(sub.subItems?.length);
                          const isSubActive = hasSub && activeSubMenu === sub.label;

                          return (
                            <div
                              key={sub.label}
                              className="relative"
                              onMouseEnter={() =>
                                setActiveSubMenu(hasSub ? sub.label : null)
                              }
                            >
                              <a
                                href={sub.href}
                                onClick={(e) => handleNav(e, sub.href)}
                                className={`flex items-center justify-between px-4 py-2.5 text-[14px] font-medium transition-colors ${
                                  isSubActive
                                    ? 'bg-indigo-50/70 text-[#4F46E5]'
                                    : 'text-[#1E293B] hover:bg-indigo-50/60 hover:text-[#4F46E5]'
                                }`}
                              >
                                <span>{sub.label}</span>
                                {hasSub && (
                                  <ChevronDown
                                    className={`h-3.5 w-3.5 transition-colors ${
                                      isSubActive ? 'text-[#4F46E5]' : 'text-slate-400'
                                    }`}
                                  />
                                )}
                              </a>

                              {/* Nested Flyout Panel */}
                              {isSubActive && (
                                <div className="absolute left-full top-0 ml-0.5 w-64 rounded-xl border border-slate-200/90 bg-white py-2 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.18)]">
                                  {sub.subItems.map((nested) => (
                                    <a
                                      key={nested.label}
                                      href={nested.href}
                                      onClick={(e) => handleNav(e, nested.href)}
                                      className="block px-4 py-2.5 text-[14px] font-medium text-[#1E293B] transition-colors hover:bg-indigo-50/70 hover:text-[#4F46E5]"
                                    >
                                      {nested.label}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className={`text-[15px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#4F46E5] font-semibold'
                    : 'text-[#1E293B] hover:text-[#4F46E5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Log in + Sign up */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="/login"
            onClick={(e) => handleNav(e, '/login')}
            className="inline-flex h-10 w-[88px] items-center justify-center rounded-full border border-slate-200 bg-white text-[14.5px] font-medium text-[#0A1322] transition-colors hover:bg-slate-50"
          >
            Log in
          </a>
          <a
            href="/signup"
            onClick={(e) => handleNav(e, '/signup')}
            className="inline-flex h-10 w-[94px] items-center justify-center rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] text-[14.5px] font-medium text-white shadow-xs transition-opacity hover:opacity-92"
          >
            Sign up
          </a>
        </div>

        {/* Mobile: Sign up + Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="/signup"
            onClick={(e) => handleNav(e, '/signup')}
            className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-4 text-[13.5px] font-medium text-white"
          >
            Sign up
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A1322]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="block text-[15px] font-medium text-[#0A1322] hover:text-[#4F46E5]"
                >
                  {item.label}
                </a>
                {item.dropdown && (
                  <div className="mt-1.5 ml-3 space-y-1.5 border-l border-indigo-100 pl-3">
                    {item.dropdown.map((sub) => (
                      <div key={sub.label}>
                        <a
                          href={sub.href}
                          onClick={(e) => handleNav(e, sub.href)}
                          className="block text-[13.5px] font-medium text-slate-600 hover:text-[#4F46E5]"
                        >
                          {sub.label}
                        </a>
                        {sub.subItems && (
                          <div className="mt-1 ml-3 space-y-1 border-l border-slate-200 pl-3">
                            {sub.subItems.map((nested) => (
                              <a
                                key={nested.label}
                                href={nested.href}
                                onClick={(e) => handleNav(e, nested.href)}
                                className="block text-[12.5px] text-slate-500 hover:text-[#4F46E5]"
                              >
                                {nested.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a
              href="/login"
              onClick={(e) => handleNav(e, '/login')}
              className="mt-1 inline-flex h-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[14.5px] font-medium text-[#0A1322]"
            >
              Log in
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
