import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES_TABS } from '../../data';

export default function ServicesAccordionSection({ onNavigate }) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <div className="text-center">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Custom{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              Digital Marketing
            </span>{' '}
            Strategies for Every Business
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4B5563]">
            Take one service or the full engine &mdash; everything scoped to
            your goals, market and budget.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3 lg:h-[360px] lg:flex-row">
          {SERVICES_TABS.map((srv, idx) => {
            const Icon = srv.icon;
            const isActive = activeServiceIdx === idx;

            return (
              <div
                key={srv.id}
                onClick={() => setActiveServiceIdx(idx)}
                className={`cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 ${
                  isActive
                    ? 'flex-[3.2] border-indigo-300 bg-white p-7 shadow-xl shadow-indigo-950/10'
                    : 'flex-[0.7] border-indigo-100 bg-white/90 p-4 hover:border-indigo-300 hover:bg-white'
                }`}
              >
                {isActive ? (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white shadow-md">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-2xl font-extrabold text-[#0A1322]">
                        {srv.title}
                      </h3>
                      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563]">
                        {srv.desc}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {srv.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-center gap-2 text-xs font-medium text-[#334155]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#4F46E5]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      <a
                        href="/contact"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNav(e, '/contact');
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5] px-5 py-2.5 text-xs font-bold text-white shadow-sm"
                      >
                        <span>{srv.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-between lg:flex-col lg:py-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-bold text-[#0A1322] lg:[writing-mode:vertical-rl]">
                      {srv.short}
                    </span>
                    <span className="text-xs font-bold text-slate-300">
                      {srv.num}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
