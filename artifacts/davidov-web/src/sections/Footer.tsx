import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

// Minimal footer. Contact details come from site_settings (DB / Admin-ready);
// current values are placeholders until real data is provided.

export function Footer() {
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10" dir="rtl">
      <div className="container mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <img
              src="/logos/logo-light.png"
              alt={settings.companyName}
              className="h-8 w-auto object-contain brightness-0 invert opacity-80"
            />
            <p className="font-mono text-[10px] tracking-[0.25em] text-white/30 uppercase mt-3">
              {settings.companyTagline}
            </p>
          </div>

          <nav aria-label="ניווט תחתון" className="flex flex-col gap-2 text-[14px] font-bold">
            <a href="#contact" className="text-white/60 hover:text-[#F5B400] transition-colors">
              בואו נדבר
            </a>
            <a href="#projects" className="text-white/60 hover:text-[#F5B400] transition-colors">
              פרויקטים
            </a>
            <a href="#lifecycle" className="text-white/60 hover:text-[#F5B400] transition-colors">
              מחזור חיי פרויקט
            </a>
          </nav>

          <div className="flex flex-col gap-2 text-[14px]">
            <a href={`tel:${settings.phone}`} className="text-white/60 hover:text-[#F5B400] transition-colors font-bold tabular-nums" dir="ltr">
              {settings.phone}
            </a>
            <a href={`mailto:${settings.email}`} className="text-white/60 hover:text-[#F5B400] transition-colors font-bold" dir="ltr">
              {settings.email}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-3 font-mono text-[10.5px] text-white/25 tracking-wider">
          <span>
            © {year} {settings.companyName}
          </span>
          <span className="uppercase">ENGINEERING / FABRICATION / EXECUTION</span>
        </div>
      </div>
    </footer>
  );
}
