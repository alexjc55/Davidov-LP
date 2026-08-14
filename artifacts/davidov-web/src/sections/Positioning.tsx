import { motion } from 'framer-motion';
import { useGetPositioningContent } from '@workspace/api-client-react';
import { defaultPositioningContent } from '../data/defaults';

export function Positioning() {
  const { data = defaultPositioningContent } = useGetPositioningContent();

  return (
    <section className="bg-[#0F0F0F] py-0 flex items-stretch min-h-[80vh] overflow-hidden">

      {/* Right: Photo (55%) */}
      <div className="hidden md:block relative w-[55%] flex-none overflow-hidden">
        <img
          src="/photos/IMG_0054_1786734296539.JPG"
          alt="פרויקט ייצור מתכת"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        {/* Gradient fade toward text side */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0F0F0F] via-[#0F0F0F]/20 to-transparent" />

        {/* Yellow vertical accent */}
        <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#F5B400]" />
      </div>

      {/* Left: Text (45%) */}
      <div className="w-full md:w-[45%] flex flex-col justify-center px-8 py-20 md:px-12 lg:px-16 xl:px-20">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.25em] mb-10 text-[#F5B400] uppercase flex items-center gap-3"
        >
          <span className="inline-block w-5 h-px bg-[#F5B400]" />
          הגישה שלנו
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-[32px] md:text-[40px] lg:text-[48px] font-light text-white mb-4 leading-[1.15] tracking-tight"
        >
          {data.headline}
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="text-[32px] md:text-[40px] lg:text-[48px] font-black text-[#F5B400] leading-[1.15] mb-10 tracking-tight"
        >
          {data.subheadline}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[16px] text-white/55 leading-relaxed mb-10 max-w-sm"
        >
          {data.tagline}
        </motion.p>

        {/* Three bullets */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col gap-4 border-t border-white/10 pt-8"
        >
          {[
            'מדידות ותכנון הנדסי מדויק',
            'ייצור ועיבוד מתכת בפיקוח מלא',
            'ניהול לוגיסטיקה, התקנה ומסירה',
          ].map((item) => (
            <div key={item} className="flex items-center gap-4 text-[15px] text-white/70">
              <span className="w-1.5 h-1.5 bg-[#F5B400] rounded-full flex-none" />
              {item}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
