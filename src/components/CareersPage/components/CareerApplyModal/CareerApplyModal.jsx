import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function CareerApplyModal({ roleTitle, onClose }) {
  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!roleTitle) return null;

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applicant.name.trim() || !applicant.phone.trim()) return;
    setSubmitted(true);
    toast.success(`Application submitted for ${roleTitle}!`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#0A1322]"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <h3 className="mt-4 text-xl font-bold text-[#0A1322]">
              Application Received!
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Thank you, <strong>{applicant.name}</strong>. Our HR team at{' '}
              <strong>Maha Digital Hub</strong> will review your profile for{' '}
              <strong className="text-[#4F46E5]">{roleTitle}</strong> and
              contact you shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#4F46E5] px-6 py-2.5 text-xs font-bold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-4">
            <div>
              <span className="text-[11px] font-bold tracking-wider text-[#4F46E5] uppercase">
                Apply for Position
              </span>
              <h3 className="mt-1 text-xl font-bold text-[#0A1322]">
                {roleTitle}
              </h3>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={applicant.name}
                onChange={(e) =>
                  setApplicant({ ...applicant, name: e.target.value })
                }
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={applicant.phone}
                onChange={(e) =>
                  setApplicant({ ...applicant, phone: e.target.value })
                }
                placeholder="e.g. 9573636632"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Email Address
              </label>
              <input
                type="email"
                value={applicant.email}
                onChange={(e) =>
                  setApplicant({ ...applicant, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Years of Experience / Portfolio Link
              </label>
              <input
                type="text"
                value={applicant.experience}
                onChange={(e) =>
                  setApplicant({ ...applicant, experience: e.target.value })
                }
                placeholder="e.g. 2.5 years in SEO & Performance Ads"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A1322] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] py-3 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
