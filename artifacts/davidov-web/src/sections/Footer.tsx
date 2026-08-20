import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

// Technical-grid footer: bordered cells like a drawing title block,
// giant wordmark strip at the bottom. Contact details come from
// site_settings (Admin-managed).

export function Footer() {
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden" dir="rtl">
      {/* Grid cells */}
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-white/10 md:divide-x md:divide-x-reverse md:divide-white/10">
          {/* Logo cell */}
          <div className="py-10 md:py-12 md:pl-10 border-b border-white/10 md:border-b-0">
            <img
              src={settings.logoUrl ?? '/logos/logo-light.png'}
              alt={settings.companyName}
              className="h-10 md:h-14 w-auto object-contain"
            />
            {settings.footerDescription && (
              <p className="text-[14px] md:text-[13px] text-white/40 mt-4 max-w-xs leading-relaxed">
                {settings.footerDescription}
              </p>
            )}
          </div>

          {/* Navigation cell */}
          <div className="py-10 md:py-12 md:px-10 border-b border-white/10 md:border-b-0">
            <span className="font-mono text-[12px] md:text-[10px] tracking-[0.3em] uppercase text-[#F5B400] block mb-5">
              / Navigation
            </span>
            <nav aria-label="ניווט תחתון" className="grid grid-cols-2 gap-x-2 sm:gap-x-6 gap-y-2.5 text-[14px] font-bold">
              <a href="#method" className="text-white/60 hover:text-[#F5B400] transition-colors">שיטת העבודה</a>
              <a href="#core-domains" className="text-white/60 hover:text-[#F5B400] transition-colors">תחומי ליבה</a>
              <a href="#lifecycle" className="text-white/60 hover:text-[#F5B400] transition-colors">מחזור חיי פרויקט</a>
              <a href="#advantages" className="text-white/60 hover:text-[#F5B400] transition-colors">היתרונות שלנו</a>
              <a href="#projects" className="text-white/60 hover:text-[#F5B400] transition-colors">פרויקטים</a>
              <a href="#contact" className="text-white/60 hover:text-[#F5B400] transition-colors">בואו נדבר</a>
            </nav>
          </div>

          {/* Contact cell */}
          <div className="py-10 md:py-12 md:pr-10">
            <span className="font-mono text-[12px] md:text-[10px] tracking-[0.3em] uppercase text-[#F5B400] block mb-5">
              / Contact
            </span>
            <div className="flex flex-col gap-2.5 text-[14px]">
              <a href={`tel:${settings.phone?.replace(/[^+\d]/g, '')}`} className="text-white hover:text-[#F5B400] transition-colors font-black text-[18px] tabular-nums font-mono whitespace-nowrap" dir="ltr">
                {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="text-white/60 hover:text-[#F5B400] transition-colors font-bold break-all" dir="ltr">
                {settings.email}
              </a>
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 mt-1 border border-white/15 px-4 py-2 font-mono text-[13px] md:text-[11px] tracking-[0.2em] uppercase text-white/70 hover:border-[#F5B400] hover:text-[#F5B400] transition-colors whitespace-nowrap"
                  dir="ltr"
                >
                  WhatsApp ↗
                </a>
              )}
              {settings.address && <span className="text-white/40">{settings.address}</span>}
              {settings.showSocialLinks &&
                settings.socialLinks.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white/60 hover:text-[#F5B400] transition-colors font-bold"
                  >
                    {s.label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] md:text-[10.5px] text-white/25 tracking-wider text-center sm:text-right">
          <span>{settings.copyrightText ?? `© ${year} ${settings.companyName}`}</span>
          <button
            type="button"
            onClick={() => {
              // Drop any #section hash so the browser doesn't re-anchor to it.
              if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
              }
              // Route through Lenis when active; otherwise drive the scroll
              // frame by frame (native smooth scroll gets cancelled mid-way
              // by in-view animations on this long page).
              if (window.__lenis) {
                window.__lenis.scrollTo('top', {
                  duration: 3.8,
                  lerp: 0,
                  lock: true,
                  easing: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
                });
                return;
              }
              const start = window.scrollY;
              const duration = 3800;
              let t0: number | null = null;
              const step = (t: number) => {
                if (t0 === null) t0 = t;
                const p = Math.min((t - t0) / duration, 1);
                const ease = -(Math.cos(Math.PI * p) - 1) / 2;
                window.scrollTo(0, Math.round(start * (1 - ease)));
                if (p < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
            }}
            className="group inline-flex items-center gap-2 uppercase tracking-[0.25em] text-white/40 hover:text-[#F5B400] transition-colors cursor-pointer"
          >
            Back to top
            <span className="w-8 h-8 border border-white/15 group-hover:border-[#F5B400] flex items-center justify-center transition-colors">↑</span>
          </button>
        </div>
      </div>

      {/* Giant wordmark strip */}
      <div aria-hidden="true" className="relative select-none pointer-events-none overflow-hidden" dir="ltr">
        <div className="text-[13vw] leading-[0.78] font-black tracking-tight text-transparent whitespace-nowrap text-center translate-y-[10%] [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] pb-2 md:pb-0">
          DAVIDOV&nbsp;&amp;&nbsp;CO
        </div>
      </div>
    </footer>
  );
}
