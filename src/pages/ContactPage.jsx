import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Send,
  ChevronDown,
  Check,
} from 'lucide-react';
import { toast } from 'react-toastify';

const SERVICE_GROUPS = [
  {
    group: 'Digital Marketing',
    items: [
      { label: 'Google Ads', price: 'From ₹5,000' },
      { label: 'Meta Ads (Facebook & Instagram)', price: 'From ₹3,000' },
      { label: 'Lead Generation', price: 'From ₹5,000' },
      { label: 'Social Media Marketing', price: 'From ₹12,000/mo' },
      { label: 'Search Engine Optimization (SEO)', price: 'From ₹15,000' },
      { label: 'Social Media Management', price: '₹12,000/mo' },
      { label: 'Video Editing (10 Reels)', price: '₹20,000' },
      { label: 'Content Marketing', price: 'Custom' },
      { label: 'LinkedIn Profile Optimization', price: '₹5,000' },
    ],
  },
  {
    group: 'Web Solutions & Branding',
    items: [
      { label: 'Website Design & Development', price: 'Offer ₹12,000' },
      { label: 'E-Commerce Website', price: 'Custom' },
      { label: 'Custom CMS Websites', price: 'Custom' },
      { label: 'Branding & Logo Design', price: 'Custom' },
      { label: 'Influencer Marketing', price: 'Custom' },
    ],
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const serviceRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (serviceRef.current && !serviceRef.current.contains(e.target)) {
        setServiceOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    if (!form.service) {
      toast.error('Please select a service type.');
      setServiceOpen(true);
      return;
    }
    setSubmitted(true);
    toast.success('Enquiry received! Maha Laxmi & team will reply shortly.');
  };

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      {/* ================================================================
          1. PAGE HEADER
         ================================================================ */}
      <section className="pt-12 pb-6 sm:pt-14 sm:pb-8">
        <div className="mx-auto max-w-[1440px] px-5 text-center sm:px-9">
          <h1
            className="text-3xl font-extrabold tracking-[-0.025em] text-[#0A1322] sm:text-5xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Contact{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] via-[#3B52F8] to-[#4F46E5] bg-clip-text text-transparent">
              Us
            </span>
          </h1>
        </div>
      </section>

      {/* ================================================================
          2. CONTACT SPLIT + ENQUIRY FORM
         ================================================================ */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 sm:px-9 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <h2
              className="text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0A1322] sm:text-[32px]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Contact Maha Digital Hub &ndash; Your Online Growth Partner
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.78] text-[#4B5563]">
              <p>
                Are you trying to improve your web presence and need a
                trustworthy partner?{' '}
                <strong className="text-[#0A1322]">Maha Digital Hub</strong> is a
                leading web development and{' '}
                <strong className="text-[#0A1322]">
                  digital marketing agency in Hyderabad
                </strong>
                , offering end-to-end solutions tailored to your business goals.
                From web hosting, web designing, and custom websites to
                full-scale e-commerce development, we provide everything you
                need to build and grow your online brand.
              </p>

              <p>
                Our expert team also specializes in powerful digital marketing
                services, including{' '}
                <strong className="text-[#0A1322]">
                  search engine optimization (SEO), Google Ads, Meta Ads
                  (Facebook &amp; Instagram), social media management, and reels
                  video editing
                </strong>
                . Whether you&rsquo;re a startup or an established business, we
                craft targeted strategies that drive traffic, generate leads,
                and boost conversions.
              </p>

              <p>
                Have a project in mind or need professional guidance? Reach out
                to us today. We&rsquo;re happy to answer your questions, discuss
                your requirements, or provide a free consultation to help you
                choose the right service.
              </p>

              <p className="font-semibold text-[#0A1322]">
                Let&rsquo;s get started together to give your business a strong
                digital foundation. Maha Digital Hub &ndash; Your Trusted
                Partner for Web Development and Digital Marketing in Hyderabad.
              </p>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl shadow-indigo-950/5 sm:p-8 lg:col-span-6"
          >
            <h3
              className="text-xl font-extrabold text-[#0A1322] sm:text-2xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Grow Your Business With Our Expertise
            </h3>

            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                <h4 className="mt-4 text-xl font-bold text-[#0A1322]">
                  Message Sent Successfully!
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5563]">
                  Thank you, <strong>{form.name}</strong>. Our team will reach
                  out to <strong className="text-[#4F46E5]">{form.phone}</strong>{' '}
                  shortly. You can also call or WhatsApp us directly at{' '}
                  <strong>9573636632</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', email: '', service: '', message: '' });
                  }}
                  className="mt-6 rounded-full border border-indigo-200 px-6 py-2.5 text-xs font-bold text-[#4F46E5] hover:bg-indigo-50"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFF] focus-within:border-[#4F46E5] focus-within:bg-white">
                  <span className="inline-flex items-center gap-1.5 border-r border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-[#0A1322]">
                    <span aria-hidden="true">🇮🇳</span>
                    <span>+91</span>
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-transparent px-4 py-3 text-sm text-[#0A1322] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                  />
                </div>

                <div ref={serviceRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServiceOpen((prev) => !prev)}
                    aria-expanded={serviceOpen}
                    aria-label="Select Service Type"
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition focus:outline-none ${
                      serviceOpen
                        ? 'border-[#4F46E5] bg-white ring-2 ring-indigo-500/15'
                        : 'border-slate-200 bg-[#F8FAFF] hover:border-indigo-200'
                    }`}
                  >
                    <span className={form.service ? 'font-medium text-[#0A1322]' : 'text-slate-400'}>
                      {form.service || 'Select Service Type *'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                        serviceOpen ? 'rotate-180 text-[#4F46E5]' : ''
                      }`}
                    />
                  </button>

                  {serviceOpen && (
                    <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-indigo-100 bg-white p-2 shadow-[0_18px_45px_-10px_rgba(15,23,42,0.18)]">
                      {SERVICE_GROUPS.map((grp) => (
                        <div key={grp.group} className="mb-2 last:mb-0">
                          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5]">
                            {grp.group}
                          </div>
                          <div className="space-y-0.5">
                            {grp.items.map((item) => {
                              const value = `${item.label} (${item.price})`;
                              const isSelected = form.service === value;
                              return (
                                <button
                                  key={item.label}
                                  type="button"
                                  onClick={() => {
                                    setForm((f) => ({ ...f, service: value }));
                                    setServiceOpen(false);
                                  }}
                                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[13px] transition ${
                                    isSelected
                                      ? 'bg-indigo-50 font-semibold text-[#4F46E5]'
                                      : 'text-[#1E293B] hover:bg-slate-50 hover:text-[#4F46E5]'
                                  }`}
                                >
                                  <span className="flex items-center gap-2 truncate">
                                    {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5]" />}
                                    <span className="truncate">{item.label}</span>
                                  </span>
                                  <span className="shrink-0 rounded-full bg-indigo-50/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
                                    {item.price}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-7 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          3. HEAD OFFICE DETAILS + VIDYANAGAR HYDERABAD MAP
         ================================================================ */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-9 lg:grid-cols-12">
          {/* Left Office Details */}
          <div className="lg:col-span-6">
            <h2
              className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Head Office
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {/* Call / WhatsApp */}
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0A1322]">
                  Call / WhatsApp
                </h3>
                <a
                  href="tel:+919573636632"
                  className="block text-[15px] font-semibold text-[#4F46E5] hover:underline"
                >
                  +91 9573636632
                </a>
                <a
                  href="https://wa.me/919573636632"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Email Us */}
              <div className="space-y-2 border-b border-slate-100 pb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0A1322]">Email Us</h3>
                <a
                  href="mailto:hello@mahadigitalhub.com"
                  className="block text-[14.5px] font-medium text-[#4B5563] hover:text-[#4F46E5]"
                >
                  hello@mahadigitalhub.com
                </a>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0A1322]">Location</h3>
                <p className="text-[14.5px] leading-relaxed text-[#4B5563]">
                  Vidyanagar, Hyderabad, Telangana
                </p>
              </div>

              {/* Office Timing */}
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <Clock className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-[#0A1322]">
                  Office Timing
                </h3>
                <p className="text-[14.5px] text-[#4B5563]">
                  Mon &ndash; Sat: 9:00 AM &ndash; 7:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Right Embedded Google Map (Vidyanagar, Hyderabad) */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white p-2 shadow-xl shadow-indigo-950/10">
              <iframe
                title="Maha Digital Hub — Vidyanagar, Hyderabad"
                src="https://maps.google.com/maps?q=Vidyanagar%2C%20Hyderabad%2C%20Telangana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-[340px] w-full rounded-2xl border-0 sm:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
