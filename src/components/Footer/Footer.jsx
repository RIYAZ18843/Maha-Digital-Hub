import mahaLogo from '../../assets/Maha-Digital-Hub-Logo.jpeg';
import { BRAND_INFO, FOOTER_COLUMNS } from '../data';

export default function Footer({ onNavigate }) {
  const handleNav = (e, path) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white pt-16 pb-10 text-[#0A1322]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-9">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="group inline-flex cursor-pointer items-center gap-2.5 no-underline rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              aria-label="Maha Digital Hub home"
            >
              <img
                src={mahaLogo}
                alt="Maha Digital Hub logo"
                className="h-12 w-12 shrink-0 rounded-lg object-contain transition-opacity duration-200 group-hover:opacity-90"
              />
              <span className="text-[18px] font-bold tracking-[-0.015em] text-[#0A1322] no-underline transition-colors duration-200 group-hover:text-[#4F46E5]">
                {BRAND_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[13.5px] leading-[1.65] text-slate-500">
              Custom websites, digital marketing, SEO, Meta &amp; Google Ads
              engineered for speed, search visibility, and measurable growth.
            </p>

            <p className="mt-4 text-[12.5px] font-medium text-slate-400">
              {BRAND_INFO.shortLocation} &middot; {BRAND_INFO.phoneDisplay}
            </p>
          </div>

          {/* 4 Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#0A1322] uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3 text-[13.5px] text-slate-600">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.path ? (
                        <a
                          href={item.path}
                          onClick={(e) => handleNav(e, item.path)}
                          className="transition-colors hover:text-[#4F46E5]"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          className="transition-colors hover:text-[#4F46E5]"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Social Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/70 pt-7 text-[13px] text-slate-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <p>&copy; {BRAND_INFO.copyrightYear} {BRAND_INFO.name}</p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/privacy"
                onClick={(e) => handleNav(e, '/privacy')}
                className="transition-colors hover:text-[#0A1322]"
              >
                Privacy
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href="/terms"
                onClick={(e) => handleNav(e, '/terms')}
                className="transition-colors hover:text-[#0A1322]"
              >
                Terms
              </a>
              <span aria-hidden="true">&middot;</span>
              <a
                href="/refund"
                onClick={(e) => handleNav(e, '/refund')}
                className="transition-colors hover:text-[#0A1322]"
              >
                Refund Policy
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={BRAND_INFO.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#0A1322]"
            >
              Instagram
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href={BRAND_INFO.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#0A1322]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href={BRAND_INFO.xHref}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#0A1322]"
            >
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
