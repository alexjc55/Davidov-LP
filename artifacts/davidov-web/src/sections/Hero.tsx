import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useGetHeroContent } from '@workspace/api-client-react';
import { defaultHeroContent } from '../data/defaults';

const PHOTOS = [
  '/photos/IMG_0003_1786734296539.JPG',
  '/photos/IMG_0054_1786734296539.JPG',
  '/photos/IMG_0073_1786734296539.JPG',
  '/photos/IMG_0090_1786734296539.JPG',
  '/photos/IMG_0105_1786734296539.JPG',
  '/photos/IMG_0109_1786734296539.JPG',
  '/photos/IMG_0123_1786734296539.JPG',
  '/photos/IMG_0138_1786734296539.JPG',
  '/photos/IMG_0149_1786734296539.JPG',
];

export function Hero() {
  const { data = defaultHeroContent, isLoading } = useGetHeroContent();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const advance = useCallback((dir: number) => {
    setDirection(dir);
    setPhotoIndex(i => (i + dir + PHOTOS.length) % PHOTOS.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => advance(1), 5000);
    return () => clearInterval(id);
  }, [advance]);

  return (
    <section className="min-h-[100dvh] pt-20 bg-[#F5F5F3] flex flex-col md:flex-row">

      {/* ── Right Column (RTL Start): Photo Carousel ── */}
      <div className="relative w-full md:w-[55%] h-[52vw] md:h-auto min-h-[320px] overflow-hidden bg-[#111]">

        {/* Crossfade photos */}
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={photoIndex}
            src={PHOTOS[photoIndex]}
            alt=""
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
              center: { opacity: 1, x: 0 },
              exit:  (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </AnimatePresence>

        {/* Dark gradient at bottom for controls readability */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        {/* Controls */}
        <div className="absolute bottom-5 left-0 right-0 flex items-center justify-between px-6 z-10">
          {/* Dots */}
          <div className="flex gap-1.5">
            {PHOTOS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > photoIndex ? 1 : -1); setPhotoIndex(i); }}
                className={`h-[3px] rounded-full transition-all duration-300 ${i === photoIndex ? 'w-6 bg-[#F5B400]' : 'w-3 bg-white/40 hover:bg-white/70'}`}
                aria-label={`תמונה ${i + 1}`}
              />
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex gap-2">
            <button
              onClick={() => advance(1)}
              className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              aria-label="תמונה הבאה"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => advance(-1)}
              className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              aria-label="תמונה קודמת"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Yellow accent bar on bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F5B400] z-10" />
      </div>

      {/* ── Left Column (RTL End): Text ── */}
      <div className="w-full md:w-[45%] flex flex-col justify-center px-8 py-14 md:px-12 lg:px-16 xl:px-20 relative">

        {/* Subtle yellow left-border accent */}
        <div className="absolute top-16 bottom-16 right-0 w-[3px] bg-[#F5B400]/20 hidden md:block" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.25em] mb-7 text-[#0A0A0A]/50 uppercase flex items-center gap-3"
        >
          <span className="inline-block w-6 h-px bg-[#F5B400]" />
          ENGINEERING METAL PROJECTS
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          <h1 className="text-[36px] md:text-[42px] lg:text-[50px] xl:text-[58px] font-black leading-[1.08] text-[#0A0A0A] mb-1 tracking-tight">
            {isLoading ? '…' : data.headline}
          </h1>
          <h2 className="text-[36px] md:text-[42px] lg:text-[50px] xl:text-[58px] font-black leading-[1.08] text-[#0A0A0A]/40 mb-8 tracking-tight">
            {isLoading ? '…' : data.subheadline}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="text-[16px] md:text-[17px] leading-relaxed text-[#0A0A0A]/60 mb-10 max-w-sm"
        >
          חברת הנדסה וייצור המנהלת פרויקטים בתחום המתכת — משלב התכנון ועד לייצור, לוגיסטיקה, התקנה ומסירה.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <a
            href="#contact"
            className="bg-[#F5B400] text-[#0A0A0A] px-9 py-4 text-[16px] font-black hover:bg-[#e0a500] transition-colors"
          >
            {isLoading ? 'בואו נדבר' : (data.primaryCtaLabel || 'בואו נדבר על הפרויקט')}
          </a>

          <a
            href="#method"
            className="group flex items-center gap-2.5 text-[#0A0A0A] font-bold text-[15px] hover:text-[#F5B400] transition-colors"
          >
            {isLoading ? 'שיטת העבודה' : (data.secondaryCtaLabel || 'הכירו את שיטת העבודה שלנו')}
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-black/8 flex gap-10"
        >
          {[
            { num: '15+', label: 'שנות ניסיון' },
            { num: '200+', label: 'פרויקטים' },
            { num: '100%', label: 'מחזור מלא' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="text-[24px] font-black text-[#0A0A0A] leading-none">{num}</div>
              <div className="text-[12px] text-[#0A0A0A]/50 mt-1 font-medium">{label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
