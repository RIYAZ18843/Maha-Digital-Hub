import { ArrowRight, Sparkles } from 'lucide-react';

export default function FoundingOffer({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#0A1322] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,70,229,0.22),transparent_55%)]"
      />

      <div className="relative mx-auto flex w-full max-w-[1560px] flex-col justify-between gap-8 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-16">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-indigo-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Limited Spots &middot; 25% Off</span>
          </div>

          <h2
            className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Founding client offer
          </h2>

          <p className="mt-4 text-[16px] leading-[1.7] text-slate-300 sm:text-[17.5px]">
            Onboarding my first 3 clients at 25% off in exchange for an honest
            testimonial and case-study permission. Senior custom engineering at
            a founding rate.
          </p>

          <p className="mt-4 text-[12.5px] font-medium text-slate-400">
            Offer available through 31 January 2027 or until all 3 spots are
            booked.
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14.5px] font-semibold text-[#0A1322] shadow-lg transition-all duration-150 hover:bg-indigo-50 active:scale-[0.98]"
          >
            <span>Claim a founding spot</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
          <span className="text-[12px] text-slate-400">
            Fixed quote &middot; Zero agency retainer
          </span>
        </div>
      </div>
    </section>
  );
}
