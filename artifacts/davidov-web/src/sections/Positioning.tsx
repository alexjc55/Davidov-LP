import { useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { useGetPositioningContent } from '@workspace/api-client-react';
import { defaultPositioningContent } from '../data/defaults';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PROJECT_PHOTOS = [
  '/photos/IMG_0123_1786734296539.JPG',
  '/photos/IMG_0138_1786734296539.JPG',
  '/photos/IMG_0149_1786734296539.JPG',
  '/photos/IMG_0109_1786734296539.JPG',
  '/photos/IMG_0054_1786734296539.JPG',
];

export function Positioning() {
  const { data = defaultPositioningContent } = useGetPositioningContent();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' });

  useEffect(() => {
    if (!emblaApi || !data.autoRotate || PROJECT_PHOTOS.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = emblaApi.rootNode();
    let timer: number | undefined;

    const pause = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = () => {
      pause();
      if (document.hidden) return;
      timer = window.setTimeout(() => emblaApi.scrollNext(), 2800);
    };
    const onVisibilityChange = () => {
      if (document.hidden) pause();
      else schedule();
    };

    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', schedule);
    document.addEventListener('visibilitychange', onVisibilityChange);
    emblaApi.on('pointerDown', pause);
    emblaApi.on('settle', schedule);
    schedule();

    return () => {
      pause();
      root.removeEventListener('mouseenter', pause);
      root.removeEventListener('mouseleave', schedule);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      emblaApi.off('pointerDown', pause);
      emblaApi.off('settle', schedule);
    };
  }, [emblaApi, data.autoRotate]);
  
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="bg-[#1B1D1F] bg-noise border-b border-white/5 relative overflow-hidden" id="method">
      
      <div className="container mx-auto px-6 md:px-12 py-20 md:py-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Text Content (Right in RTL) */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-mono text-sm tracking-[0.3em] text-[#F5B400] mb-8 flex items-center gap-4 uppercase flex-wrap"
            >
              <span className="whitespace-nowrap flex-none">{'{ 02 }'}</span>
              <span className="w-8 md:w-12 h-px bg-[#F5B400]/50 flex-none" />
              <span className="text-white/70">OUR APPROACH</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="text-[34px] md:text-[50px] lg:text-[60px] font-black text-white mb-2 leading-[1.05] tracking-tight break-words"
            >
              {data.headline}
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
              className="text-[28px] md:text-[42px] lg:text-[50px] font-black text-metallic leading-[1.1] mb-10 tracking-tight break-words"
            >
              {data.subheadline}
            </motion.h3>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative pl-6 border-r-2 border-[#F5B400]/40 mb-12"
            >
              <p className="text-[16px] md:text-[20px] text-white/60 leading-relaxed font-medium">
                {data.tagline}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6"
            >
              {[
                { num: '01', title: 'תכנון קפדני', desc: 'מדידות שטח מדויקות ואפיון מלא.' },
                { num: '02', title: 'ייצור במפעל', desc: 'מכונות CNC ועיבוד מתכת תחת קורת גג אחת.' },
                { num: '03', title: 'לוגיסטיקה והתקנה', desc: 'שינוע מאובטח והרכבה בטוחה.' },
                { num: '04', title: 'מסירת פרויקט', desc: 'בקרת איכות ותיק מתקן מפורט.' },
              ].map((item) => (
                <div key={item.num} className="group">
                  <div className="font-mono text-[13px] md:text-xs text-[#F5B400] mb-2 whitespace-nowrap">{item.num}</div>
                  <h4 className="text-white font-bold text-lg mb-1 break-words">{item.title}</h4>
                  <p className="text-white/40 text-[14px]">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Embla Carousel Gallery (Left in RTL) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            className="w-full lg:w-[55%] relative scroll-mt-24"
            id="positioning-carousel"
          >
            {/* The carousel viewport */}
            <div className="overflow-hidden" ref={emblaRef} dir="rtl">
              <div className="flex touch-pan-y">
                {PROJECT_PHOTOS.map((src, index) => (
                  <div key={index} className="flex-[0_0_100%] min-w-0 pl-4 relative">
                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5 group">
                      <img 
                        src={src} 
                        alt={`Project details ${index + 1}`} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                      
                      {/* Inner border frame overlay */}
                      <div className="absolute inset-4 border border-white/20 pointer-events-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute -bottom-6 left-4 flex items-center gap-2 bg-[#1B1D1F] p-2 z-10 border border-white/10">
              <button 
                onClick={scrollPrev}
                className="w-12 h-12 flex items-center justify-center bg-white/5 text-white hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors"
                aria-label="Previous image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollNext}
                className="w-12 h-12 flex items-center justify-center bg-white/5 text-white hover:bg-[#F5B400] hover:text-[#0A0A0A] transition-colors"
                aria-label="Next image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            
            {/* Accent square */}
            <div className="absolute top-0 right-4 w-4 h-4 bg-[#F5B400] z-10 translate-x-1/2 -translate-y-1/2" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
