import { WHY_CHOOSE_ITEMS } from '../../data';

export default function WhyChooseUsSection() {
  return (
    <section className="border-t border-slate-100 bg-[#F8FAFF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-9">
        <div className="text-center">
          <h2
            className="text-3xl font-extrabold text-[#0A1322] sm:text-4xl"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Why We&rsquo;re the Right Choice for Your{' '}
            <span className="bg-gradient-to-r from-[#1E5EFF] to-[#7C3AED] bg-clip-text text-transparent">
              Business
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#4B5563]">
            We don&rsquo;t just offer digital marketing services &mdash; we
            offer solutions that drive measurable growth.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-white p-6 shadow-lg shadow-indigo-950/5 transition-all hover:-translate-y-1 hover:border-indigo-300"
              >
                <span className="absolute right-5 top-4 text-4xl font-black text-indigo-100">
                  {item.num}
                </span>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#1E5EFF] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0A1322]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
