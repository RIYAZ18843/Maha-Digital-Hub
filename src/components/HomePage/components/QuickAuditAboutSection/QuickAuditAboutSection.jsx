import { useState } from 'react';
import { BarChart3, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { HOMEPAGE_MEDIA, ABOUT_BULLETS } from '../../data';
import HomeServiceDropdown from '../HomeServiceDropdown/HomeServiceDropdown';

export default function QuickAuditAboutSection({ onNavigate }) {
  const [quickForm, setQuickForm] = useState({
    name: '',
    phone: '',
    service: 'SEO & Local SEO',
  });

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickForm.name.trim() || !quickForm.phone.trim()) return;
    toast.success(
      `Free audit requested for ${quickForm.name}! We will call ${quickForm.phone} shortly.`
    );
    setQuickForm({ name: '', phone: '', service: 'SEO & Local SEO' });
  };

  return (
    <section className="bg-gradient-to-b from-[#F5F7FF] to-white pt-10 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        {/* Gradient Quick Audit Bar */}
        <form
          onSubmit={handleQuickSubmit}
          className="flex flex-col items-stretch justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#4F46E5] via-[#3B52F8] to-[#1E5EFF] p-5 text-white shadow-xl shadow-indigo-500/20 lg:flex-row lg:items-center lg:px-8 lg:py-6"
        >
          <div className="shrink-0">
            <h2 className="text-lg font-extrabold leading-tight sm:text-xl">
              Let&rsquo;s start your digital journey
            </h2>
            <p className="mt-1 text-xs text-indigo-100">
              Free audit and a plan within 24 hours &mdash; no obligation.
            </p>
          </div>

          <div className="grid flex-1 gap-3 sm:grid-cols-3 lg:max-w-3xl">
            <input
              type="text"
              required
              placeholder="E.g. Ramesh Kumar"
              value={quickForm.name}
              onChange={(e) =>
                setQuickForm({ ...quickForm, name: e.target.value })
              }
              className="rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm text-white placeholder:text-indigo-100/80 focus:border-white focus:outline-none"
            />
            <input
              type="tel"
              required
              placeholder="+91 95736 36632"
              value={quickForm.phone}
              onChange={(e) =>
                setQuickForm({ ...quickForm, phone: e.target.value })
              }
              className="rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm text-white placeholder:text-indigo-100/80 focus:border-white focus:outline-none"
            />
            <div className="flex gap-2">
              <HomeServiceDropdown
                dark
                value={quickForm.service}
                onChange={(val) => setQuickForm({ ...quickForm, service: val })}
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#4F46E5] shadow-sm transition-transform hover:scale-[1.03]"
              >
                Submit
              </button>
            </div>
          </div>
        </form>

        {/* About Us Split */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2.5 shadow-xl shadow-indigo-950/10">
              <img
                src={HOMEPAGE_MEDIA.websiteDesignImg}
                alt="Maha Digital Hub — Best Digital Marketing Agency in Hyderabad"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="absolute -left-3 -top-4 hidden rounded-2xl border border-indigo-100 bg-white p-3.5 shadow-lg sm:block">
              <BarChart3 className="h-6 w-6 text-[#4F46E5]" />
            </div>

            <div className="absolute -bottom-4 right-4 rounded-2xl bg-gradient-to-r from-[#4F46E5] to-[#1E5EFF] px-5 py-3 text-white shadow-lg">
              <div className="text-2xl font-extrabold leading-none">50+</div>
              <div className="mt-0.5 text-[11px] font-medium text-indigo-100">
                Projects Delivered
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2
              className="text-3xl font-extrabold leading-[1.15] text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Best{' '}
              <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
                Digital Marketing
              </span>{' '}
              Agency in Hyderabad
            </h2>

            <p className="mt-4 text-[15px] leading-[1.78] text-[#4B5563]">
              <strong>Maha Digital Hub</strong> is a full-service web
              development and digital marketing agency in Vidyanagar, Hyderabad
              specializing in Custom Websites, SEO, Google Ads, Meta Ads, Social
              Media Management, and Reels Video Editing. Recognized for
              creativity, reliability, and performance, we deliver measurable
              growth for ambitious businesses.
            </p>

            <ul className="mt-5 space-y-2.5 text-[14px] text-[#334155]">
              {ABOUT_BULLETS.map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <a
              href="/about"
              onClick={(e) => handleNav(e, '/about')}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-3 text-xs font-bold text-white shadow-md transition-transform hover:scale-[1.03]"
            >
              <span>About Maha Digital Hub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
