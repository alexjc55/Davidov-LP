import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGetHeroContent } from '@workspace/api-client-react';
import { defaultHeroContent } from '../data/defaults';

const PHOTOS = [
  '/photos/IMG_0003_1786734296539.JPG',
  '/photos/IMG_0138_1786734296539.JPG',
  '/photos/IMG_0175_1786734296539.JPG',
  '/photos/IMG_0054_1786734296539.JPG',
];

export function Hero() {
  const { data = defaultHeroContent, isLoading } = useGetHeroContent();
  const [photoIndex, setPhotoIndex] = useState(0);

  const advance = useCallback(() => {
    setPhotoIndex(i => (i + 1) % PHOTOS.length);
  }, []);

  useEffect(() => {
    const id = setInterval(advance, 6000);
    return () => clearInterval(id);
  }, [advance]);

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center bg-[#0A0A0A] overflow-hidden pt-20">
      
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={photoIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={PHOTOS[photoIndex]}
              alt="Davidov Project"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-transparent z-10" />
      </div>

      {/* Content Container */}
      <div className="container relative z-20 mx-auto px-6 md:px-12 flex flex-col justify-center h-full pt-10 pb-24">
        
        {/* Section Marker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-mono text-sm tracking-[0.3em] text-[#F5B400] mb-8 flex items-center gap-4 uppercase"
        >
          <span>{'{ 01 }'}</span>
          <span className="w-12 h-px bg-[#F5B400]/50" />
          <span className="text-white/70">DAVIDOV ENGINEERING</span>
        </motion.div>

        {/* Headlines */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.25, 1, 0.5, 1] }}
            className="text-[42px] sm:text-[56px] md:text-[70px] lg:text-[80px] font-black leading-[1.05] tracking-tight text-white mb-2"
          >
            {isLoading ? '...' : data.headline}
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease: [0.25, 1, 0.5, 1] }}
            className="text-[30px] sm:text-[38px] md:text-[46px] lg:text-[54px] font-black leading-[1.05] tracking-tight text-metallic mb-10"
          >
            {isLoading ? '...' : data.subheadline}
          </motion.h2>
        </div>

        {/* Details & CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-4"
        >
          <a
            href={data.primaryCtaLink ?? '#contact'}
            className="relative group overflow-hidden bg-[#F5B400] text-[#0A0A0A] px-10 py-5 text-[16px] font-black tracking-wide"
          >
            <span className="relative z-10">{isLoading ? '...' : data.primaryCtaLabel}</span>
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right" />
          </a>

          <div className="flex gap-10 border-r border-white/20 pr-8" dir="rtl">
            <div className="flex flex-col">
              <span className="text-white text-2xl font-bold font-mono tabular-nums">5</span>
              <span className="text-white/40 text-xs font-mono tracking-wider">מתכננים מקצועיים</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-2xl font-bold font-mono tabular-nums">4</span>
              <span className="text-white/40 text-xs font-mono tracking-wider">מפעלי ייצור</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white text-2xl font-bold font-mono tabular-nums">6</span>
              <span className="text-white/40 text-xs font-mono tracking-wider">צוותי התקנה</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] text-white/40 tracking-[0.3em] uppercase rotate-90 mb-6">Scroll</span>
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-[50%] bg-[#F5B400]"
          />
        </div>
      </motion.div>

    </section>
  );
}
