import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

// Full section navigation, in page order.
const NAV_ITEMS = [
  { href: '#method', label: 'שיטת העבודה', en: 'METHOD' },
  { href: '#core-domains', label: 'תחומי ליבה', en: 'CORE DOMAINS' },
  { href: '#capability-stats', label: 'נתונים ויכולות', en: 'CAPABILITIES' },
  { href: '#lifecycle', label: 'מחזור חיי פרויקט', en: 'LIFECYCLE' },
  { href: '#drawing-to-product', label: 'מהשרטוט למוצר', en: 'DRAWING → PRODUCT' },
  { href: '#advantages', label: 'היתרונות שלנו', en: 'ADVANTAGES' },
  { href: '#projects', label: 'פרויקטים', en: 'PROJECTS' },
  { href: '#contact', label: 'צור קשר', en: 'CONTACT' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();

  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';
  }, []);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 border-b ${
          isScrolled 
            ? 'bg-[#0A0A0A]/90 backdrop-blur-xl border-white/5 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-6">

          {/* Right (RTL start): burger + quick nav */}
          <div className="flex-1 flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="תפריט"
              aria-expanded={menuOpen}
              className="text-white p-2 -mr-2 hover:text-[#F5B400] transition-colors cursor-pointer"
            >
              <Menu size={28} />
            </button>
            <nav className="hidden md:flex items-center gap-10">
              <a href="#method" className="text-[13px] font-bold text-white/70 hover:text-[#F5B400] tracking-wide transition-colors uppercase">
                שיטת העבודה
              </a>
              <a href="#projects" className="text-[13px] font-bold text-white/70 hover:text-[#F5B400] tracking-wide transition-colors uppercase">
                פרויקטים
              </a>
            </nav>
          </div>

          {/* Center: Logo */}
          <div className="flex-none flex justify-center">
            <Link href="/" className="flex items-center">
              <img
                src="/logos/logo-light.png"
                alt="DAVIDOV & Co. Ltd"
                className="h-10 md:h-12 w-auto object-contain hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* Left: CTA (RTL End) */}
          <div className="flex-1 flex justify-end">
            <a
              href="#contact"
              className="hidden md:inline-block group relative overflow-hidden bg-white/10 text-white border border-white/20 px-8 py-3 text-[13px] font-bold tracking-wide transition-all hover:border-[#F5B400]"
            >
              <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">בואו נדבר</span>
              <div className="absolute inset-0 bg-[#F5B400] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
            </a>
          </div>

        </div>
      </header>

      {/* Side drawer menu — slides in from the right (RTL) on all viewports */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              className="fixed top-0 bottom-0 right-0 z-[70] w-full sm:w-[420px] bg-[#0A0A0A] bg-noise border-l border-white/10 flex flex-col"
              dir="rtl"
              role="dialog"
              aria-modal="true"
              aria-label="תפריט ניווט"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-8 pt-7 pb-6 border-b border-white/10 flex-none">
                <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-white/40">
                  MENU
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="סגירה"
                  autoFocus
                  className="w-10 h-10 border border-white/15 text-white/70 hover:bg-[#F5B400] hover:border-[#F5B400] hover:text-[#0A0A0A] transition-colors cursor-pointer flex items-center justify-center"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Section links */}
              <nav className="flex-1 overflow-y-auto px-8 py-8">
                <ul className="space-y-0">
                  {NAV_ITEMS.map(({ href, label, en }, i) => (
                    <li key={href}>
                      <motion.a
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.08 + i * 0.05 }}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center gap-5 py-4 border-b border-white/10 hover:border-[#F5B400]/60 transition-colors"
                      >
                        <span className="font-mono text-[12px] text-[#F5B400] tabular-nums flex-none">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[22px] font-black text-white/80 group-hover:text-white transition-colors leading-none">
                          {label}
                        </span>
                        <span className="mr-auto font-mono text-[9px] tracking-[0.2em] uppercase text-white/25 group-hover:text-[#F5B400] transition-colors flex-none">
                          {en}
                        </span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Drawer footer: contacts + CTA */}
              <div className="flex-none px-8 pb-8 pt-6 border-t border-white/10 space-y-4">
                <div className="space-y-2">
                  {settings.phone && (
                    <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-3 text-white/60 hover:text-[#F5B400] transition-colors text-[14px] font-medium" dir="ltr">
                      <Phone size={15} className="flex-none" />
                      <span className="font-mono tracking-wide">{settings.phone}</span>
                    </a>
                  )}
                  {settings.email && (
                    <a href={`mailto:${settings.email}`} className="flex items-center gap-3 text-white/60 hover:text-[#F5B400] transition-colors text-[14px] font-medium" dir="ltr">
                      <Mail size={15} className="flex-none" />
                      <span className="font-mono tracking-wide">{settings.email}</span>
                    </a>
                  )}
                </div>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center bg-[#F5B400] text-[#0A0A0A] px-10 py-4 text-[16px] font-black w-full hover:bg-[#ffcb1f] transition-colors"
                >
                  התחילו פרויקט
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
