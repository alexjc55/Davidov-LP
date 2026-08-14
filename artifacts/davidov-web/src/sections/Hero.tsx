import { motion } from 'framer-motion';
import { ChevronDown, Crosshair } from 'lucide-react';
import { useGetHeroContent } from '@workspace/api-client-react';
import { defaultHeroContent } from '../data/defaults';

export function Hero() {
  const { data = defaultHeroContent, isLoading } = useGetHeroContent();
  
  return (
    <section className="relative min-h-[100dvh] w-full bg-[#0A0A0A] overflow-hidden flex items-center pt-20">
      
      {/* Background Engineering Pattern */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `
               linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
             `,
             backgroundSize: '4rem 4rem'
           }}
      />
      
      {/* Decorative Crosshairs */}
      <div className="absolute top-1/4 left-1/4 z-0 text-white/10 pointer-events-none">
        <Crosshair size={48} strokeWidth={0.5} />
      </div>
      <div className="absolute bottom-1/4 right-1/4 z-0 text-white/10 pointer-events-none">
        <Crosshair size={48} strokeWidth={0.5} />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Main Content (RTL -> Right side) */}
        <div className="flex-1 w-full max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 flex items-center gap-4"
          >
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="font-mono text-xs tracking-[0.3em] text-white/60">
              {isLoading ? "LOADING..." : (data.projectBadge || "PROJECT 0248")}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] text-foreground mb-6"
          >
            {isLoading ? (
              <div className="animate-pulse bg-white/10 h-20 w-3/4 mb-4 rounded" />
            ) : (
              <>
                <span className="block">{data.headline}</span>
                <span className="block text-white/50">{data.subheadline}</span>
              </>
            )}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl font-light leading-relaxed mb-12"
          >
            חברת הנדסה וייצור טכנולוגית המנהלת פרויקטים בתחום המתכת — משלב המדידות והתכנון ועד לייצור, לוגיסטיקה, התקנה ומסירת הפרויקט.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <button className="bg-primary text-primary-foreground px-8 py-4 text-lg font-bold transition-transform hover:-translate-y-1">
              {data.primaryCtaLabel}
            </button>
            <button className="border border-white/20 text-white px-8 py-4 text-lg font-bold transition-colors hover:bg-white/5">
              {data.secondaryCtaLabel}
            </button>
          </motion.div>
        </div>

        {/* Engineering Status Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hidden lg:flex flex-col gap-6 p-8 border border-white/10 bg-black/40 backdrop-blur-sm relative"
        >
          {/* Corner markers */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary -translate-x-px -translate-y-px" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary translate-x-px -translate-y-px" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary -translate-x-px translate-y-px" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary translate-x-px translate-y-px" />

          <div className="font-mono text-xs text-white/40 tracking-[0.2em] mb-4">SYSTEM STATUS // LIVE</div>
          
          {data.statusIndicators.map((indicator, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="flex justify-between items-end border-b border-white/10 pb-2 gap-12">
                <span className="font-mono text-sm tracking-wider text-white/80">{indicator.stage}</span>
                <span className={`font-mono text-xs font-bold tracking-widest ${indicator.isActive ? 'text-primary' : 'text-white/40'}`}>
                  {indicator.status}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
