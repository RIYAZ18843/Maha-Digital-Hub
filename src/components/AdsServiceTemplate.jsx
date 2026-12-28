import { useState } from 'react';
import { toast } from 'react-toastify';
import {
  CheckCircle2,
  Plus,
  Minus,
  Phone,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function AdsServiceTemplate({ config, onNavigate }) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please enter your name and phone number.');
      return;
    }
    setSubmitted(true);
    toast.success(
      `Thank you, ${form.name.trim()}! Our ${config.badgeLabel} specialist will call you shortly.`
    );
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  const activeService = config.servicesTabs[activeTabIdx];
  const activeCase = config.caseStudies[activeCaseIdx];

  return (
    <div className="bg-[#F8FAFF] text-[#0A1322]">
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-[#0A1026] py-16 sm:py-24">
        <img
          src={config.heroImage}
          alt={config.heroAlt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,16,38,0.55) 0%, rgba(10,16,38,0.82) 100%)',
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          {config.heroLogo && (
            <div className="mb-5 flex justify-center">
              <div className="relative inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/15 p-3.5 shadow-2xl shadow-indigo-950/40 backdrop-blur-md">
                <span className="absolute -inset-1 -z-10 animate-pulse rounded-2xl bg-gradient-to-r from-[#5B3DF5]/40 via-[#7C3AED]/40 to-[#06B6D4]/40 blur-md" />
                {config.heroLogo}
              </div>
            </div>
          )}
          <h1
            className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-[54px] lg:leading-[1.12]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            {config.heroHeadline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-100 sm:text-base">
            {config.heroSubheadline}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {config.priceBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-5 py-3 text-sm font-extrabold text-emerald-200 backdrop-blur-md">
                {config.priceBadge}
              </span>
            )}
            <a
              href="#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/35 transition hover:-translate-y-0.5"
            >
              Get Free Campaign Audit
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="tel:+919573636632"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <Phone className="h-4 w-4" />
              Call +91 9573636632
            </a>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['50+', 'Active Brands'],
              ['4.9★', 'Client Rating'],
              ['100%', 'Transparent ROI'],
              ['24h', 'Audit Turnaround'],
            ].map(([stat, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-md"
              >
                <div className="text-lg font-extrabold text-white sm:text-xl">{stat}</div>
                <div className="text-[11px] font-medium text-slate-200">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Enquiry Form + Agency Overview & What Are Services */}
      <section id="enquiry-form" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-9 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Enquiry Now Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-xl shadow-indigo-950/8 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  className="text-xl font-extrabold text-[#0A1322]"
                  style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                >
                  Enquiry Now
                </h2>
                {config.priceBadge && (
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-[#4F46E5]">
                    {config.priceBadge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Share your business goals and get a tailored {config.badgeLabel} plan within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your Name *"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-2.5 text-sm text-[#0A1322] outline-hidden transition focus:border-[#4F46E5] focus:bg-white"
                />

                <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFF] focus-within:border-[#4F46E5] focus-within:bg-white">
                  <span className="inline-flex items-center border-r border-slate-200 bg-slate-100/80 px-3 text-xs font-bold text-[#0A1322]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="Phone Number *"
                    className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#0A1322] outline-hidden"
                  />
                </div>

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-2.5 text-sm text-[#0A1322] outline-hidden transition focus:border-[#4F46E5] focus:bg-white"
                />

                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about your business & target leads..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-2.5 text-sm text-[#0A1322] outline-hidden transition focus:border-[#4F46E5] focus:bg-white"
                />

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-600/25 transition hover:opacity-95"
                >
                  Submit Enquiry
                </button>
              </form>

              {submitted && (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                  Enquiry received! Call or WhatsApp us anytime at +91 9573636632.
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
                <a
                  href="tel:+919573636632"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#4F46E5] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  9573636632
                </a>
                <a
                  href="https://wa.me/919573636632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-600 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Chat
                </a>
              </div>
            </div>
          </div>

          {/* Right: Agency Overview + What Are Services */}
          <div className="lg:col-span-8">
            <h2
              className="text-2xl font-extrabold leading-snug text-[#0A1322] sm:text-3xl lg:text-[34px]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Best{' '}
              <span className="inline-block rounded-lg bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] px-3 py-0.5 text-white">
                {config.badgeLabel}
              </span>{' '}
              Agency in Hyderabad
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              {config.overviewParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <h3
                className="text-lg font-extrabold text-[#0A1322] sm:text-xl"
                style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
              >
                {config.whatIsHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {config.whatIsBullets.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#334155]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Vertical Services Tabs */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-9 lg:py-16">
        <h2
          className="text-center text-2xl font-extrabold text-[#0A1322] sm:text-3xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          {config.servicesSectionTitle}
        </h2>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {config.servicesTabs.map((tab, idx) => {
              const isActive = idx === activeTabIdx;
              return (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  className={`w-full rounded-xl px-4 py-3 text-left text-xs font-bold transition sm:text-[13px] ${
                    isActive
                      ? 'bg-gradient-to-r from-[#5B3DF5] to-[#7C3AED] text-white shadow-md shadow-indigo-600/20'
                      : 'border border-indigo-100 bg-white text-[#1E293B] hover:border-indigo-300 hover:text-[#4F46E5]'
                  }`}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-lg shadow-indigo-950/5 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-[#4F46E5]">
              <Sparkles className="h-3.5 w-3.5" />
              Included in {config.badgeLabel}
            </div>
            <h3
              className="mt-3 text-xl font-extrabold text-[#0A1322]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              {activeService.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              {activeService.description}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
              {activeService.bullets.map((b, i) => (
                <li key={i} className="flex items-center gap-2.5 text-xs font-medium text-[#334155] sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href="#enquiry-form"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4F46E5] hover:underline sm:text-sm"
              >
                Request this in your campaign
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 6-Step Process Vertical Stack */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-9 lg:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {config.processSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex items-start gap-4 rounded-2xl border border-indigo-100/80 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md sm:gap-5 sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5B3DF5] to-[#7C3AED] text-white shadow-md shadow-indigo-600/20">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="text-base font-extrabold text-[#0A1322] sm:text-lg"
                      style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <span className="font-mono text-xs font-bold text-indigo-400">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. 6 Colorful Feature Cards (2 x 3 Grid) */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-9 lg:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {config.featureCards.map((card, idx) => {
            const isTeal = idx % 3 === 1 || idx === 5;
            return (
              <div
                key={card.title}
                className={`flex min-h-[210px] flex-col items-center justify-center rounded-2xl p-7 text-center text-white shadow-lg transition hover:-translate-y-1 ${
                  isTeal
                    ? 'bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#0891B2] shadow-teal-950/15'
                    : 'bg-gradient-to-br from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] shadow-indigo-950/20'
                }`}
              >
                <h3
                  className="text-lg font-extrabold sm:text-xl"
                  style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-white/90 sm:text-[13.5px]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Industry Case Studies Tabs */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-9 lg:py-16">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {config.caseStudies.map((cs, idx) => {
            const isActive = idx === activeCaseIdx;
            return (
              <button
                key={cs.industry}
                type="button"
                onClick={() => setActiveCaseIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-[13px] ${
                  isActive
                    ? 'bg-[#0A1322] text-white shadow-sm'
                    : 'border border-indigo-100 bg-white text-[#4B5563] hover:border-indigo-300 hover:text-[#0A1322]'
                }`}
              >
                {cs.industry}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-indigo-100 bg-white p-6 shadow-md shadow-indigo-950/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
              {activeCase.industry}
            </span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {activeCase.resultBadge}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-[15px]">
            {activeCase.summary}
          </p>
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-8 sm:px-9">
        <h2
          className="text-center text-2xl font-extrabold text-[#0A1322] sm:text-3xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {config.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0A1322] transition hover:bg-indigo-50/40 sm:px-6"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <Minus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                  ) : (
                    <Plus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-[#4B5563] sm:px-6 sm:text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate?.('/contact')}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-6 py-2.5 text-xs font-bold text-[#4F46E5] shadow-2xs transition hover:border-[#4F46E5] hover:bg-indigo-50/50"
          >
            Need a custom quote? Contact Maha Digital Hub
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
