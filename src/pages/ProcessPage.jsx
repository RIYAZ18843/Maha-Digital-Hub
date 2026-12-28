import { ArrowRight, Check } from 'lucide-react';

const PROCESS_STEPS = [
  {
    num: '01',
    day: 'DAY 1',
    title: 'Discovery call (Free, 30 min)',
    youGet:
      'Honest recommendation on scope, timeline, and stack — even if we decide not to work together.',
    needFromYou:
      'A quick overview of your business, audience, and what success looks like for this launch.',
  },
  {
    num: '02',
    day: 'DAYS 2–3',
    title: 'Fixed proposal & clickable prototype',
    youGet:
      'Written fixed price, structured sitemap, launch date, and a clickable preview before production code.',
    needFromYou:
      'Approval of the prototype direction plus 50% deposit (or 33% milestone for MVPs/stores).',
  },
  {
    num: '03',
    day: 'DAYS 4–24 (DEPENDING ON SCOPE)',
    title: 'Design & build in weekly iterations',
    youGet:
      'Live staging link, weekly Loom walkthrough videos, and zero black-box agency silence.',
    needFromYou:
      'Feedback within 1–2 business days at review checkpoints (2 revision rounds per stage included).',
  },
  {
    num: '04',
    day: 'FINAL 2 DAYS',
    title: 'Testing, SEO basics & launch',
    youGet:
      'Cross-device QA, basic SEO metadata, analytics setup, domain cutover, and a recorded CMS walkthrough.',
    needFromYou:
      'Domain DNS access for deployment and final milestone sign-off.',
  },
  {
    num: '05',
    day: 'POST-LAUNCH',
    title: '14-day warranty & optional support',
    youGet:
      '14-day bug warranty included on every build, 100% Git repository transfer, and optional $99/mo Care plan.',
    needFromYou:
      'Flag anything unexpected in the first 14 days — fixed fast at no extra cost.',
  },
];

export default function ProcessPage({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <div className="bg-[#FAFAF8]">
      {/* Hero */}
      <section className="border-b border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center rounded-full border border-slate-200 bg-[#F5F7FA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#374151] uppercase">
              Process
            </div>
            <h1
              className="text-[clamp(2.2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.08]"
              style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
            >
              A simple, fixed-price process
            </h1>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#525866] sm:text-[18px]">
              No confusing retainers, no rotating account managers. You work
              directly with me from day one to launch &mdash; with clear
              deliverables and dates agreed before writing a line of code.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Step Blocks */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] space-y-6 px-6 sm:px-10 lg:px-16">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-3xl border border-[#E6E4DF] bg-white p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#5244F2]/10 text-[13px] font-bold text-[#5244F2]">
                  {step.num}
                </span>
                <span className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-slate-600 uppercase">
                  {step.day}
                </span>
              </div>

              <h2 className="mt-4 text-[22px] font-bold text-[#0A1322] sm:text-[25px]">
                {step.title}
              </h2>

              <div className="mt-6 grid gap-6 border-t border-slate-100 pt-6 md:grid-cols-2">
                <div>
                  <div className="text-[11px] font-bold tracking-[0.16em] text-[#5244F2] uppercase">
                    What you get
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#374151]">
                    {step.youGet}
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-[0.16em] text-slate-500 uppercase">
                    What I need from you
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#525866]">
                    {step.needFromYou}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prep & Feedback */}
      <section className="border-t border-[#E6E4DF] bg-white py-16 lg:py-20">
        <div className="mx-auto w-full max-w-[1560px] grid gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8">
            <h3 className="text-[20px] font-bold text-[#0A1322]">
              What I need from you
            </h3>
            <ul className="mt-5 space-y-3 text-[14.5px] text-[#374151]">
              {[
                'Business overview, rough notes, or existing brochure copy',
                'Logo files & brand colors (or I can create a clean typographic mark)',
                '2–3 reference sites you admire (or hate)',
                'Timely feedback at the prototype and staging milestones',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 text-[#5244F2] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E6E4DF] bg-[#FAFAF8] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] font-bold text-[#0A1322]">
                How feedback works
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#525866]">
                Every build has two structured review checkpoints: the clickable
                prototype and the live staging URL. I share crisp async Loom
                walkthroughs so you can review at your convenience and reply via
                email, Slack, or WhatsApp without pointless status meetings.
              </p>
            </div>
            <div className="mt-6">
              <a
                href="/architecture"
                onClick={(e) => handleNav(e, '/architecture')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
              >
                <span>Want the technical stack details? Read How I build</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mx-auto mt-14 max-w-[1560px] px-6 text-center sm:px-10 lg:px-16">
          <h2 className="text-[26px] font-bold text-[#0A1322]">
            Ready to map out your project?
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
              href="/pricing"
              onClick={(e) => handleNav(e, '/pricing')}
              className="inline-flex items-center rounded-full border border-[#E6E4DF] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#0A1322] hover:bg-slate-50"
            >
              See pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
