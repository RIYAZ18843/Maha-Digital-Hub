import { ArrowRight } from 'lucide-react';

export default function ServicesHeroSection({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
            Services
          </div>
          <h1
            className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            Websites and MVPs built around your business.
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
            Two focused tracks &mdash; one for business owners who need an
            authoritative site quickly, and one for startup founders shipping
            their first product.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#4335E0]"
            >
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
