import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { data: siteSettings = defaultSiteSettings } = useGetSiteSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-background/90 backdrop-blur-md border-border/50 py-4 shadow-sm'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Right side (RTL) / Visual Left: CTA Button */}
          <div className="hidden md:flex flex-1 justify-start">
            <Link 
              href="/contact" 
              className="bg-primary text-primary-foreground px-6 py-2 text-sm font-bold tracking-wide transition-transform hover:-translate-y-0.5 hover:shadow-lg"
            >
              בואו נדבר
            </Link>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <Link href="/" className="group flex flex-col items-center">
              <div className="text-xl md:text-2xl font-black tracking-[0.2em] font-sans flex items-center gap-2 uppercase">
                DAVIDOV & CO LTD
                <div className="w-2 h-2 bg-primary group-hover:scale-150 transition-transform"></div>
              </div>
            </Link>
          </div>

          {/* Left side (RTL) / Visual Right: Nav Links */}
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <Link href="#method" className="text-sm font-medium hover:text-primary transition-colors">
              שיטת העבודה
            </Link>
            <Link href="#projects" className="text-sm font-medium hover:text-primary transition-colors">
              פרויקטים
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              צור קשר
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex justify-end flex-1">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="text-foreground p-2"
            >
              <Menu size={24} />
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
            className="fixed inset-0 z-[60] bg-background flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-foreground p-2"
              >
                <X size={32} />
              </button>
              <div className="text-lg font-black tracking-widest font-sans flex items-center gap-2">
                DAVIDOV & CO
                <div className="w-2 h-2 bg-primary"></div>
              </div>
            </div>
            
            <nav className="flex flex-col gap-8 items-center justify-center flex-1 pb-20">
              <Link 
                href="#method" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-bold hover:text-primary transition-colors"
              >
                שיטת העבודה
              </Link>
              <Link 
                href="#projects" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-bold hover:text-primary transition-colors"
              >
                פרויקטים
              </Link>
              <Link 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-bold hover:text-primary transition-colors"
              >
                צור קשר
              </Link>
              <div className="mt-8">
                <Link 
                  href="/contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-primary text-primary-foreground px-8 py-4 text-lg font-bold inline-block"
                >
                  בואו נדבר
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
