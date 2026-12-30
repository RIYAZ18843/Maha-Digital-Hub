import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { AUTH_BRAND } from '../../data';

export default function LoginCard({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoggedIn(true);
    toast.success('Welcome back to Maha Digital Hub!');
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
            Welcome Back
          </h1>
          <p className="mt-1.5 text-sm text-[#4B5563]">
            Log in to your <strong className="text-[#4F46E5]">Maha Digital Hub</strong> client portal
          </p>
        </div>

        {loggedIn ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h2 className="mt-4 text-xl font-bold text-[#0A1322]">
              Signed In!
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Logged in as <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={(e) => handleNav(e, '/')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-6 py-2.5 text-xs font-bold text-white shadow-md"
            >
              <span>Go to Homepage</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} autoComplete="off" className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="maha-login-email"
                  autoComplete="off"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@mahadigitalhub.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-4 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-600">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    toast.info('Password reset link sent if account exists.')
                  }
                  className="text-xs font-semibold text-[#4F46E5] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="maha-login-password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFF] py-3 pl-10 pr-10 text-sm text-[#0A1322] placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0A1322]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-transform hover:scale-[1.01]"
            >
              <span>Log in</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-xs text-[#4B5563]">
          New to Maha Digital Hub?{' '}
          <a
            href="/signup"
            onClick={(e) => handleNav(e, '/signup')}
            className="font-bold text-[#4F46E5] hover:underline"
          >
            Create an account
          </a>
        </p>
      </motion.div>
    </div>
  );
}
