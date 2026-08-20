import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGetSiteSettings } from '@workspace/api-client-react';

export function Preloader() {
  const { data: settings } = useGetSiteSettings();
  const preloaderLabel = settings?.preloaderLabel ?? 'ENGINEERING / FABRICATION / EXECUTION';
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const previousOverflowRef = useRef<string | null>(null);

  const releaseScrollLock = useCallback(() => {
    if (previousOverflowRef.current === null) return;
    document.body.style.overflow = previousOverflowRef.current;
    previousOverflowRef.current = null;
    requestAnimationFrame(() => window.__lenis?.resize());
  }, []);

  useEffect(() => {
    // Disable scrolling while preloader is active
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let current = 0;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        timeout = setTimeout(() => {
          setIsLoading(false);
        }, 500); // Hold at 100% briefly
      }
      setProgress(current);
    }, 150); // Speed of counter

    return () => {
      clearInterval(interval);
      if (timeout) clearTimeout(timeout);
      releaseScrollLock();
    };
  }, [releaseScrollLock]);

  return (
    <AnimatePresence onExitComplete={releaseScrollLock}>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-between p-10 bg-noise"
        >
          {/* Top marker */}
          <div className="w-full flex justify-between font-mono text-xs text-white/40 tracking-[0.2em] uppercase">
            <span>DAVIDOV & CO LTD</span>
            <span>SYSTEM INIT</span>
          </div>

          {/* Center Logo & Progress */}
          <div className="flex flex-col items-center gap-12 relative z-10">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="overflow-hidden"
            >
              <img 
                src="/logos/logo-light.png" 
                alt="DAVIDOV & CO" 
                className="h-12 md:h-16 w-auto object-contain brightness-0 invert opacity-90"
              />
            </motion.div>
            
            <div className="flex flex-col items-center gap-4">
              <div className="text-[#F5B400] font-black text-6xl md:text-8xl tracking-tighter tabular-nums leading-none">
                {progress}
                <span className="text-3xl md:text-5xl text-white/20">%</span>
              </div>
              <div className="h-[2px] w-48 bg-white/10 overflow-hidden">
                <motion.div 
                  className="h-full bg-[#F5B400]"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </div>
          </div>

          {/* Bottom text */}
          <div className="w-full text-center font-mono text-xs text-white/30 tracking-widest uppercase">
            {preloaderLabel}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
