import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DELIVERABLE_CATEGORIES,
  RIBBON_THEMES,
  DELIVERABLE_FEATURES,
} from '../../data';

export default function EngineeredSection() {
  const [activeCategory, setActiveCategory] = useState('Digital Marketing');

  const visibleFeatures =
    activeCategory === 'All'
      ? DELIVERABLE_FEATURES
      : DELIVERABLE_FEATURES.filter((item) => item.category === activeCategory);

  return (
    <section className="border-t border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="min-w-0">
            <h2
              className="text-[clamp(1.45rem,2.9vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#0A1322] sm:whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Engineered for{' '}
              <span className="text-[#4F46E5]">Unfair Advantage.</span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.6] text-slate-600 lg:max-w-none">
              Every website and digital marketing campaign ships complete with
              design, lead capture, performance tracking, and full ownership.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter deliverables"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-slate-200/90 bg-slate-50 p-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)] xl:shrink-0 xl:self-auto"
          >
            {DELIVERABLE_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#0A1322] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-white hover:text-[#0A1322]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((item, idx) => {
            const Icon = item.icon;
            const ribbon = RIBBON_THEMES[idx % RIBBON_THEMES.length];

            return (
              <div
                key={item.id}
                className="group relative flex items-center justify-center py-8"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-12 h-full w-1/2 skew-x-[15deg] rounded-xl bg-gradient-to-br ${ribbon} transition-all duration-500 group-hover:left-4 group-hover:w-[calc(100%-2rem)] group-hover:skew-x-0`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-12 h-full w-1/2 skew-x-[15deg] rounded-xl bg-gradient-to-br ${ribbon} opacity-75 blur-2xl transition-all duration-500 group-hover:left-4 group-hover:w-[calc(100%-2rem)] group-hover:skew-x-0`}
                />

                <div className="relative z-10 flex w-full flex-col justify-between rounded-xl border border-white/35 bg-slate-950/60 p-7 text-white shadow-[0_10px_30px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-transform duration-500 group-hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-white/80 uppercase">
                        <Icon className="h-4 w-4 stroke-[1.8]" />
                        <span>{item.category}</span>
                      </span>
                      <span className="font-mono text-[11px] text-white/60">
                        {item.id}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[20px] font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-white/90">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-[12px] font-bold text-[#0A1322] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                      <span>{item.badge}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#4F46E5]" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
