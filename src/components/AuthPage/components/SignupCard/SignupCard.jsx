import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Lock,
  Building2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { AUTH_BRAND } from '../../data';

export default function SignupCard({ onNavigate }) {
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    email: '',
    password: '',
  });
  const [created, setCreated] = useState(false);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) return;
    setCreated(true);
    toast.success('Account created! Welcome to Maha Digital Hub.');
  };

  return (
    <div className="relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F7FF] via-[#F8FAFF] to-[#EBF0FF] px-4 py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(79,70,229,0.08),transparent_50%),radial-gradient(ellipse_at_80%_75%,rgba(30,94,255,0.09),transparent_50%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-7 shadow-2xl shadow-indigo-950/10 sm:p-9"
      >
        <div className="text-center">
          <img
            src={AUTH_BRAND.logo}
            alt="Maha Digital Hub logo"
            className="mx-auto h-14 w-14 rounded-xl object-contain"
          />
          <h1
            className="mt-3 text-2xl font-extrabold text-[#0A1322]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Create Your Account
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563]">
            Start growing with{' '}
            <strong className="text-[#4F46E5]">Maha Digital Hub</strong>
          </p>
        </div>

        {created ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h2 className="mt-4 text-xl font-bold text-[#0A1322]">
              Account Created!
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Welcome, <strong>{form.name}</strong>! Your Maha Digital Hub
              workspace is ready.
            </p>
            <button
              type="button"
              onClick={(e) => handleNav(e, '/login')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-2.5 text-xs font-bold text-white shadow-md"
            >
              <span>Proceed to Log in</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off" className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Full Name *
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Business / Brand Name
              </label>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                  placeholder="e.g. Studio Hyderabad"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Phone / WhatsApp Number
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 9573636632"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="maha-signup-email"
                  autoComplete="off"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@mahadigitalhub.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Password *
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  name="maha-signup-password"
                  autoComplete="new-password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Create a strong password"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-transform hover:scale-[1.01]"
            >
              <span>Sign up</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-[#4B5563]">
          Already have an account?{' '}
          <a
            href="/login"
            onClick={(e) => handleNav(e, '/login')}
            className="font-bold text-[#4F46E5] hover:underline"
          >
            Log in
          </a>
        </p>
      </motion.div>
    </div>
  );
}
