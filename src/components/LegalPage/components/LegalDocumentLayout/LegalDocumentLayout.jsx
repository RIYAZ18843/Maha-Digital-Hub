import { ArrowLeft } from 'lucide-react';

export function LegalDocumentLayout({
  title,
  sections,
  crossLinks,
  showEmailInCrossLinks = false,
  onNavigate,
}) {
  const handleNav = (e, targetPath) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetPath);
    }
  };

  return (
    <div className="bg-[#FAFAF8] py-16 lg:py-24">
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-10">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="mb-8 inline-flex items-center gap-2 text-[14px] font-semibold text-[#5244F2] hover:text-[#4335E0]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </a>

        <article>
          {/* Eyebrow */}
          <div className="mb-4 inline-flex items-center rounded-full bg-[#5244F2]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#5244F2] uppercase">
            Legal
          </div>

          <h1
            className="text-[clamp(2.1rem,3.8vw,2.9rem)] font-bold tracking-[-0.025em] text-[#0A1322] leading-[1.1]"
            style={{ fontFamily: "'Montserrat', 'Inter', sans-serif" }}
          >
            {title}
          </h1>

          <p className="mt-3.5 text-[14px] font-medium text-slate-500">
            Effective date: 1 December 2026 &middot; Contact:{' '}
            <a
              href="mailto:hello@mahadigitalhub.com"
              className="text-[#5244F2] hover:underline"
            >
              hello@mahadigitalhub.com
            </a>
          </p>

          <hr className="my-8 border-[#E6E4DF]" />

          {/* Numbered Sections */}
          <div className="space-y-9">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[19px] font-bold text-[#0A1322]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.78] text-[#525866]">
                  {section.body}
                  {section.emailLinkAfter && (
                    <>
                      <a
                        href="mailto:hello@mahadigitalhub.com"
                        className="font-medium text-[#5244F2] hover:underline"
                      >
                        hello@mahadigitalhub.com
                      </a>
                      {section.emailLinkAfter}
                    </>
                  )}
                  {section.emailLinkEnd && (
                    <>
                      <a
                        href="mailto:hello@mahadigitalhub.com"
                        className="font-medium text-[#5244F2] hover:underline"
                      >
                        hello@mahadigitalhub.com
                      </a>
                      {section.emailLinkEnd}
                    </>
                  )}
                </p>
              </section>
            ))}
          </div>

          {/* Bottom Cross-links */}
          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[#E6E4DF] pt-7 text-[14.5px] font-semibold">
            {crossLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNav(e, link.path)}
                className="text-[#5244F2] hover:text-[#4335E0] hover:underline"
              >
                {link.label}
              </a>
            ))}
            {showEmailInCrossLinks && (
              <a
                href="mailto:hello@mahadigitalhub.com"
                className="text-slate-600 hover:text-[#0A1322] hover:underline"
              >
                hello@mahadigitalhub.com
              </a>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default LegalDocumentLayout;
