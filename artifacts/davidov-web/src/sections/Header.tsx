import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F5F5F3]/97 backdrop-blur-md border-b border-black/8 py-3 shadow-[0_1px_12px_rgba(0,0,0,0.06)]'
            : 'bg-[#F5F5F3]/75 backdrop-blur-sm py-5'
        }`}
      >
        <div className="container mx-auto px-6 md:px-10 flex items-center justify-between gap-6">

          {/* RTL Start / Visual Right: CTA */}
          <div className="hidden md:flex flex-none">
            <a
              href="#contact"
              className="bg-[#F5B400] text-[#0A0A0A] px-7 py-2.5 text-[14px] font-black tracking-wide hover:bg-[#e0a500] transition-colors whitespace-nowrap"
            >
              בואו נדבר
            </a>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="flex items-center">
              <img
                src="/logos/logo-dark.png"
                alt="DAVIDOV & Co. Ltd — Metal engineering works"
                className="h-9 md:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* RTL End / Visual Left: Nav */}
          <nav className="hidden md:flex flex-none items-center gap-8">
            <a href="#method" className="text-[14px] font-bold text-[#0A0A0A] hover:text-[#F5B400] transition-colors">
              שיטת העבודה
            </a>
            <a href="#projects" className="text-[14px] font-bold text-[#0A0A0A] hover:text-[#F5B400] transition-colors">
              פרויקטים
            </a>
            <a href="#contact" className="text-[14px] font-bold text-[#0A0A0A] hover:text-[#F5B400] transition-colors">
              צור קשר
            </a>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden flex justify-end flex-none">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-[#0A0A0A] p-1.5"
              aria-label="פתח תפריט"
            >
              <Menu size={26} />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#0A0A0A] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/70 hover:text-white transition-colors p-1"
                aria-label="סגור תפריט"
              >
                <X size={30} />
              </button>
              <img
                src="/logos/logo-light.png"
                alt="DAVIDOV & Co. Ltd"
                className="h-8 w-auto object-contain"
              />
            </div>

            <nav className="flex flex-col gap-8 flex-1 justify-center">
              {[
                { href: '#method', label: 'שיטת העבודה' },
                { href: '#projects', label: 'פרויקטים' },
                { href: '#contact', label: 'צור קשר' },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[36px] font-black text-white hover:text-[#F5B400] transition-colors leading-none"
                >
                  {label}
                </a>
              ))}
              <div className="mt-8 pt-8 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block bg-[#F5B400] text-[#0A0A0A] px-10 py-4 text-[18px] font-black"
                >
                  בואו נדבר
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
