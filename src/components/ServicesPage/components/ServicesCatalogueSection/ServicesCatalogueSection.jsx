import { ArrowRight } from 'lucide-react';
import { SERVICES_CATALOGUE } from '../../data';

export default function ServicesCatalogueSection({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="border-t border-[#E6E4DF] py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <h2
          className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#0A1322]"
          style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
        >
          All ways we can work together
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_CATALOGUE.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-3xl border border-[#E6E4DF] bg-white p-7"
            >
              <div>
                <div className="text-[11.5px] font-semibold text-slate-500 uppercase tracking-wider">
                  {item.timeline}
                </div>
                <h3 className="mt-2 text-[20px] font-bold text-[#0A1322]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#525866]">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <a
                  href={`/contact?type=${item.typeParam}`}
                  onClick={(e) => handleNav(e, `/contact?type=${item.typeParam}`)}
                  className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
                >
                  <span>Start this project</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={item.detailsPath}
                  onClick={(e) => handleNav(e, item.detailsPath)}
                  className="text-[13px] font-semibold text-slate-600 hover:text-[#0A1322]"
                >
                  Details
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
