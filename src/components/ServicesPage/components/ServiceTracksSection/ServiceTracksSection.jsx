import { ArrowRight, Check } from 'lucide-react';

export default function ServiceTracksSection({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-[1560px] grid gap-7 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div className="rounded-3xl border border-[#E6E4DF] bg-white p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              <span>Track 1 &middot; Business Owners</span>
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-slate-700 normal-case tracking-normal">
                7&ndash;14 days
              </span>
            </div>
            <h2 className="mt-4 text-[26px] font-bold text-[#0A1322]">
              For Business Owners
            </h2>
            <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-[14.5px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>Plain-English positioning that wins client trust</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>WhatsApp, calendar &amp; email enquiry routing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>Clean CMS handover + recorded walkthrough</span>
              </li>
            </ul>
          </div>
          <div className="mt-7">
            <a
              href="/contact?type=Business+website"
              onClick={(e) => handleNav(e, '/contact?type=Business+website')}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A1322] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1A2438]"
            >
              <span>Discuss a business website</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E6E4DF] bg-white p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              <span>Track 2 &middot; Startup Founders</span>
              <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-slate-700 normal-case tracking-normal">
                2&ndash;4 weeks
              </span>
            </div>
            <h2 className="mt-4 text-[26px] font-bold text-[#0A1322]">
              For Startup Founders
            </h2>
            <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-[14.5px] text-[#374151]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>Auth, Turso/Postgres DB &amp; core workflows</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>Weekly staging links + async Loom walkthroughs</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                <span>Readable, maintainable TypeScript codebase</span>
              </li>
            </ul>
          </div>
          <div className="mt-7">
            <a
              href="/contact?type=Startup+MVP"
              onClick={(e) => handleNav(e, '/contact?type=Startup+MVP')}
              className="inline-flex items-center gap-2 rounded-full bg-[#5244F2] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#4335E0]"
            >
              <span>Discuss a startup MVP</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
