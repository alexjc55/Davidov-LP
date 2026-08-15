import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { useGetHeroContent } from '@workspace/api-client-react';
import { defaultHeroContent } from '../data/defaults';

const DEFAULT_PHOTOS = [
  '/photos/IMG_0003_1786734296539.JPG',
  '/photos/IMG_0138_1786734296539.JPG',
  '/photos/IMG_0175_1786734296539.JPG',
  '/photos/IMG_0054_1786734296539.JPG',
];

export function Hero() {
  const { data = defaultHeroContent, isLoading } = useGetHeroContent();
  const photos = data.slideImages?.length ? data.slideImages : DEFAULT_PHOTOS;
  const [photoIndex, setPhotoIndex] = useState(0);

  // Parallax: background drifts slower, content lifts and fades as you scroll away.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  const advance = useCallback(() => {
    setPhotoIndex(i => (i + 1) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const id = setInterval(advance, 6000);
    return () => clearInterval(id);
  }, [advance]);

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] w-full flex items-center bg-[#0A0A0A] overflow-hidden pt-20">
      
      {/* Background Images */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 will-change-transform">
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
              src={photos[photoIndex % photos.length]}
              alt="Davidov Project"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-black/50 sm:bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 sm:via-transparent to-transparent z-10 opacity-90 sm:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 sm:from-[#0A0A0A]/80 via-transparent to-transparent z-10" />
      </motion.div>

      {/* Blueprint grid overlay — lines draw themselves on load */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 z-10 w-full h-full pointer-events-none opacity-[0.4]"
        preserveAspectRatio="none"
      >
        {['25%', '50%', '75%'].map((x, i) => (
          <motion.line
            key={`v${x}`}
            x1={x} y1="0" x2={x} y2="100%"
            stroke="rgba(255,255,255,0.07)" strokeWidth="1"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.6 + i * 0.2, ease: 'easeOut' }}
          />
        ))}
        <motion.line
          x1="0" y1="82%" x2="100%" y2="82%"
          stroke="rgba(245,180,0,0.14)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 1.1, ease: 'easeOut' }}
        />
        {[['25%', '82%'], ['50%', '82%'], ['75%', '82%']].map(([x, y]) => (
          <motion.g key={`c${x}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 2 }}>
            <line x1={x} y1={`calc(${y} - 6px)`} x2={x} y2={`calc(${y} + 6px)`} stroke="rgba(245,180,0,0.5)" strokeWidth="1" />
          </motion.g>
        ))}
      </svg>

      {/* Content Container */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container relative z-20 mx-auto px-6 md:px-12 flex flex-col justify-center h-full pt-16 sm:pt-10 pb-36 sm:pb-24 will-change-transform">
        
        {/* Section Marker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-mono text-sm tracking-[0.3em] text-[#F5B400] mb-8 flex items-center gap-4 uppercase flex-wrap"
        >
          <span className="whitespace-nowrap flex-none">{'{ 01 }'}</span>
          <span className="w-8 md:w-12 h-px bg-[#F5B400]/50 flex-none" />
          <span className="text-white/70">DAVIDOV ENGINEERING</span>
        </motion.div>

        {/* Headlines */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.25, 1, 0.5, 1] }}
            className="text-[36px] sm:text-[56px] md:text-[70px] lg:text-[80px] font-black leading-[1.05] tracking-tight text-white mb-2 break-words"
          >
            {isLoading ? '...' : data.headline}
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease: [0.25, 1, 0.5, 1] }}
            className="text-[26px] sm:text-[38px] md:text-[46px] lg:text-[54px] font-black leading-[1.05] tracking-tight text-metallic mb-10 break-words"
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

          <div className="flex flex-row gap-4 sm:gap-10 border-t sm:border-t-0 sm:border-r border-white/20 pt-6 sm:pt-0 sm:pr-8 mt-6 sm:mt-0 w-full sm:w-auto justify-between sm:justify-start" dir="rtl">
            <div className="flex flex-col">
              <AnimatedNumber value="5" className="text-white text-2xl font-bold font-mono tabular-nums" />
              <span className="text-white/40 text-[11px] sm:text-xs font-mono tracking-wide sm:tracking-wider whitespace-nowrap">מתכננים מקצועיים</span>
            </div>
            <div className="flex flex-col">
              <AnimatedNumber value="4" className="text-white text-2xl font-bold font-mono tabular-nums" />
              <span className="text-white/40 text-[11px] sm:text-xs font-mono tracking-wide sm:tracking-wider whitespace-nowrap">מפעלי ייצור</span>
            </div>
            <div className="flex flex-col">
              <AnimatedNumber value="6" className="text-white text-2xl font-bold font-mono tabular-nums" />
              <span className="text-white/40 text-[11px] sm:text-xs font-mono tracking-wide sm:tracking-wider whitespace-nowrap">צוותי התקנה</span>
            </div>
          </div>
        </motion.div>

      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-4 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 sm:gap-3"
      >
        <span className="font-mono text-[10px] md:text-[10px] text-white/40 tracking-[0.3em] uppercase rotate-90 mb-5 sm:mb-6">Scroll</span>
        <div className="w-[1px] h-10 sm:h-16 bg-white/10 relative overflow-hidden">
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
