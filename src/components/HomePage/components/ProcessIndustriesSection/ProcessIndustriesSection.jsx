import { HOME_PROCESS_STEPS, INDUSTRIES } from '../../data';

export default function ProcessIndustriesSection() {
  return (
    <section className="border-t border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        {/* How We Work */}
        <div className="text-center">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            A proven process,{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              not guesswork
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#4B5563]">
            Four steps from first call to compounding results &mdash; with a
            report at every stage.
          </p>
        </div>

        <div className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-12 right-12 top-7 hidden h-0.5 bg-gradient-to-r from-indigo-200 via-[#4F46E5] to-indigo-200 lg:block"
          />
          {HOME_PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative text-center">
                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white shadow-lg shadow-indigo-500/25">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0A1322]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Industries We Serve */}
        <div className="mt-20 text-center">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Deep experience in{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              your industry
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.title}
                className={`rounded-3xl border p-6 transition-all ${
                  ind.featured
                    ? 'border-[#4F46E5] bg-[#F8FAFF] shadow-xl shadow-indigo-500/10'
                    : 'border-indigo-100 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-[#4F46E5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0A1322]">
                  {ind.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  {ind.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ind.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-indigo-100 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
