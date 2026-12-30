import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES_INCLUDED, SERVICES_NOT_INCLUDED } from '../../data';

export default function IncludedScopeSection({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="border-t border-[#E6E4DF] bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1560px] grid gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8">
          <h3 className="text-[20px] font-bold text-[#0A1322]">
            What&rsquo;s included in every build
          </h3>
          <ul className="mt-5 space-y-3">
            {SERVICES_INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[14.5px] text-[#374151]"
              >
                <Check className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8">
          <h3 className="text-[20px] font-bold text-[#0A1322]">
            What&rsquo;s not included (unless scoped)
          </h3>
          <ul className="mt-5 space-y-3">
            {SERVICES_NOT_INCLUDED.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[14.5px] text-[#525866]"
              >
                <X className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1560px] px-6 text-center sm:px-10 lg:px-16">
        <h2 className="text-[26px] font-bold text-[#0A1322]">
          Not sure which track fits best?
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3.5">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-7 py-3.5 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
          >
            <span>Book a free 30-min call</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="/work"
            onClick={(e) => handleNav(e, '/work')}
            className="inline-flex items-center rounded-full border border-[#E6E4DF] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-50"
          >
            See concept work
          </a>
        </div>
      </div>
    </section>
  );
}
