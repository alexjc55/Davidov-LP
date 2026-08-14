import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    // Enforce RTL
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F5F5F3]/95 backdrop-blur-sm shadow-sm py-4 border-b border-black/5'
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* RTL Start / Visual Right: CTA Button */}
          <div className="hidden md:flex flex-1 justify-start">
            <Link 
              href="#contact" 
              className="bg-[#0A0A0A] text-white px-8 py-3 text-[15px] font-bold tracking-wide hover:bg-black/80 transition-colors"
            >
              בואו נדבר
            </Link>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="group flex flex-col items-center">
              <div className="text-xl md:text-2xl font-black tracking-[0.15em] font-sans flex items-center gap-1.5 uppercase text-[#0A0A0A]">
                DAVIDOV & CO LTD
                <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-150 transition-transform"></div>
              </div>
            </Link>
          </div>

          {/* RTL End / Visual Left: Nav Links */}
          <div className="hidden md:flex flex-1 justify-end gap-10">
            <a href="#method" className="text-[15px] font-bold text-[#0A0A0A]/80 hover:text-primary transition-colors">
              שיטת העבודה
            </a>
            <a href="#projects" className="text-[15px] font-bold text-[#0A0A0A]/80 hover:text-primary transition-colors">
              פרויקטים
            </a>
            <a href="#contact" className="text-[15px] font-bold text-[#0A0A0A]/80 hover:text-primary transition-colors">
              צור קשר
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex justify-end flex-1">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="text-[#0A0A0A] p-2"
            >
              <Menu size={28} />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[#F5F5F3] flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-16 pt-2">
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#0A0A0A] p-2"
              >
                <X size={32} />
              </button>
              <div className="text-xl font-black tracking-widest font-sans flex items-center gap-2">
                DAVIDOV & CO
                <div className="w-2 h-2 bg-primary"></div>
              </div>
            </div>
            
            <nav className="flex flex-col gap-10 items-center justify-center flex-1 pb-20">
              <a 
                href="#method" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-black text-[#0A0A0A] hover:text-primary transition-colors"
              >
                שיטת העבודה
              </a>
              <a 
                href="#projects" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-black text-[#0A0A0A] hover:text-primary transition-colors"
              >
                פרויקטים
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-black text-[#0A0A0A] hover:text-primary transition-colors"
              >
                צור קשר
              </a>
              <div className="mt-12">
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-[#0A0A0A] text-white px-12 py-5 text-xl font-bold inline-block"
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
