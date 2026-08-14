import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Hide header when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    // Solid background when scrolled
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" }
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 border-b ${
          isScrolled 
            ? 'bg-[#0A0A0A]/90 backdrop-blur-xl border-white/5 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-6">

          {/* Right: Navigation (RTL Start) */}
          <nav className="hidden md:flex flex-1 items-center gap-10">
            <a href="#method" className="text-[13px] font-bold text-white/70 hover:text-[#F5B400] tracking-wide transition-colors uppercase">
              שיטת העבודה
            </a>
            <a href="#projects" className="text-[13px] font-bold text-white/70 hover:text-[#F5B400] tracking-wide transition-colors uppercase">
              פרויקטים
            </a>
          </nav>

          {/* Center: Logo */}
          <div className="flex-none flex justify-center z-50">
            <Link href="/" className="flex items-center">
              <img
                src="/logos/logo-light.png"
                alt="DAVIDOV & Co. Ltd"
                className="h-8 md:h-9 w-auto object-contain brightness-0 invert hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>

          {/* Left: CTA (RTL End) */}
          <div className="hidden md:flex flex-1 justify-end">
            <a
              href="#contact"
              className="group relative overflow-hidden bg-white/10 text-white border border-white/20 px-8 py-3 text-[13px] font-bold tracking-wide transition-all hover:border-[#F5B400]"
            >
              <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">בואו נדבר</span>
              <div className="absolute inset-0 bg-[#F5B400] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex justify-end flex-none z-50">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0A0A] flex flex-col pt-32 px-8 pb-12 bg-noise"
          >
            <nav className="flex flex-col gap-10 flex-1 justify-center">
              {[
                { href: '#method', label: 'שיטת העבודה', num: '01' },
                { href: '#projects', label: 'פרויקטים', num: '02' },
                { href: '#contact', label: 'צור קשר', num: '03' },
              ].map(({ href, label, num }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-end gap-6 border-b border-white/10 pb-4"
                >
                  <span className="font-mono text-sm text-[#F5B400] mb-1">{num}</span>
                  <span className="text-[40px] font-black text-white group-hover:text-[#F5B400] transition-colors leading-none tracking-tight">
                    {label}
                  </span>
                </a>
              ))}
            </nav>
            <div className="mt-auto pt-10">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center bg-[#F5B400] text-[#0A0A0A] px-10 py-5 text-[18px] font-black w-full"
              >
                התחילו פרויקט
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
