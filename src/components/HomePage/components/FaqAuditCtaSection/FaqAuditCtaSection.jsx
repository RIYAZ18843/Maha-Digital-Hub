import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { HOME_FAQ_ITEMS } from '../../data';
import HomeServiceDropdown from '../HomeServiceDropdown/HomeServiceDropdown';

export default function FaqAuditCtaSection({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [auditForm, setAuditForm] = useState({
    name: '',
    phone: '',
    need: 'SEO & Local SEO',
  });

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleAuditSubmit = (e) => {
    e.preventDefault();
    if (!auditForm.name.trim() || !auditForm.phone.trim()) return;
    toast.success(
      `Audit request received! Maha Digital Hub will reach out to ${auditForm.phone}.`
    );
    setAuditForm({ name: '', phone: '', need: 'SEO & Local SEO' });
  };

  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <h2
          className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          Empowering Growth with{' '}
          <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
            Innovation
          </span>
        </h2>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Left FAQ Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border px-5 py-4 transition-colors ${
                    isOpen
                      ? 'border-[#4F46E5] bg-[#F8FAFF]'
                      : 'border-slate-200 bg-white hover:border-indigo-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-[#0A1322]"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Free Audit Card */}
          <form
            onSubmit={handleAuditSubmit}
            className="rounded-3xl border border-indigo-100 bg-[#F8FAFF] p-6 shadow-xl shadow-indigo-950/5 sm:p-8 lg:col-span-5"
          >
            <h3 className="text-xl font-extrabold text-[#0A1322]">
              Request your free audit
            </h3>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Ramesh Kumar"
                  value={auditForm.name}
                  onChange={(e) =>
                    setAuditForm({ ...auditForm, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 95736 36632"
                  value={auditForm.phone}
                  onChange={(e) =>
                    setAuditForm({ ...auditForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  What do you need?
                </label>
                <HomeServiceDropdown
                  value={auditForm.need}
                  onChange={(val) => setAuditForm({ ...auditForm, need: val })}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
              >
                Get my free audit
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Gradient CTA Banner */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#4F46E5] via-[#3B52F8] to-[#1E5EFF] p-8 text-white shadow-xl sm:flex-row sm:items-center sm:p-12">
          <div>
            <h2
              className="text-2xl font-extrabold leading-tight sm:text-4xl"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              Helping Your Business
              <span className="block">in the Smartest Way Possible</span>
            </h2>
          </div>

          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0A1322] shadow-md transition-transform hover:scale-[1.03]"
          >
            <span>Book a 20-min call</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
