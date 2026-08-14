import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useGetHeroContent } from '@workspace/api-client-react';
import { defaultHeroContent } from '../data/defaults';

export function Hero() {
  const { data = defaultHeroContent, isLoading } = useGetHeroContent();
  
  return (
    <section className="min-h-[100dvh] pt-24 md:pt-0 bg-[#F5F5F3] flex flex-col md:flex-row items-stretch">
      
      {/* Right Column (RTL Start) - Photo Slot */}
      <div className="w-full md:w-[55%] h-[50vh] md:h-auto p-4 md:p-8 flex flex-col">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full h-full bg-[#1A1A1A] border border-black/10 relative flex items-center justify-center overflow-hidden"
        >
          {/* Real photo can be injected here */}
          <div className="text-white/20 font-mono text-sm tracking-[0.3em] z-10 select-none">
            PHOTO / VIDEO
          </div>
          
          {/* Technical Label */}
          <div className="absolute bottom-6 right-6 text-white/40 font-mono text-[11px] tracking-widest z-10">
            {isLoading ? "LOADING..." : (data.projectBadge || "PROJECT 0248")}
          </div>
        </motion.div>
      </div>

      {/* Left Column (RTL End) - Text Content */}
      <div className="w-full md:w-[45%] flex flex-col justify-center p-8 md:p-16 lg:p-24 xl:pr-32">
        <div className="max-w-xl">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-mono text-[12px] tracking-[0.2em] mb-8 text-[#0A0A0A]/60 uppercase"
          >
            ENGINEERING METAL PROJECTS
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          >
            <h1 className="text-[36px] md:text-[42px] lg:text-[48px] xl:text-[56px] font-black leading-[1.1] text-[#0A0A0A] mb-1 tracking-tight">
              {isLoading ? "..." : data.headline}
            </h1>
            <h2 className="text-[36px] md:text-[42px] lg:text-[48px] xl:text-[56px] font-black leading-[1.1] text-[#0A0A0A]/50 mb-10 tracking-tight">
              {isLoading ? "..." : data.subheadline}
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[18px] md:text-[19px] leading-relaxed text-[#0A0A0A]/70 mb-12"
          >
            חברת הנדסה וייצור טכנולוגית המנהלת פרויקטים בתחום המתכת — משלב המדידות והתכנון ועד לייצור, לוגיסטיקה, התקנה ומסירת הפרויקט.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col xl:flex-row items-start xl:items-center gap-8"
          >
            <button className="bg-[#0A0A0A] text-white px-10 py-5 text-[18px] font-bold hover:bg-black/80 transition-colors">
              {data.primaryCtaLabel}
            </button>
            
            <a href="#method" className="group flex items-center gap-3 text-[#0A0A0A] font-bold text-[18px] hover:text-primary transition-colors">
              {data.secondaryCtaLabel}
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-2" />
            </a>
          </motion.div>

        </div>
      </div>

    </section>
  );
}
