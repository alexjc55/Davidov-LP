import { motion } from 'framer-motion';
import { useGetPositioningContent } from '@workspace/api-client-react';
import { defaultPositioningContent } from '../data/defaults';

export function Positioning() {
  const { data = defaultPositioningContent } = useGetPositioningContent();

  return (
    <section className="bg-[#0A0A0A] text-white py-32 md:py-48 relative overflow-hidden">
      
      {/* Subtle typographic background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.02]">
        <div className="text-[15vw] font-black leading-none whitespace-nowrap">
          DAVIDOV & CO
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-5xl font-light text-white/70 mb-8">
              {data.headline}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h3 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] mb-16 tracking-tight">
              {data.subheadline}
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="inline-flex items-center justify-center gap-6 px-8 py-4 border border-primary/30 bg-primary/5 rounded-none"
          >
            <div className="w-2 h-2 bg-primary rotate-45"></div>
            <p className="text-xl md:text-2xl font-bold text-primary tracking-wide">
              {data.tagline}
            </p>
            <div className="w-2 h-2 bg-primary rotate-45"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
