import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { useListLifecycleSteps } from '@workspace/api-client-react';
import { defaultLifecycleSteps } from '../data/defaults';

export function Lifecycle() {
  const { data: steps = defaultLifecycleSteps } = useListLifecycleSteps();
  const [activeStep, setActiveStep] = useState(0);
  
  // Create a ref for the container to track scroll progress
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Automatically update active step based on scroll position inside this section
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      // Calculate which step should be active based on scroll percentage
      if (steps.length === 0) return;
      const stepIndex = Math.min(
        Math.max(0, Math.floor(latest * steps.length)),
        steps.length - 1
      );
      // Functional setter keeps a single stable subscription
      setActiveStep(prev => (prev === stepIndex ? prev : stepIndex));
    });
  }, [scrollYProgress, steps.length]);

  return (
    <section className="bg-[#F5F5F3] relative" id="lifecycle" ref={containerRef}>
      
      {/* Background large watermark */}
      <div className="absolute top-20 right-0 pointer-events-none overflow-hidden h-full w-full select-none flex items-center justify-center opacity-[0.03]">
        <span className="text-[30vw] font-black text-[#0A0A0A] font-mono leading-none tracking-tighter mix-blend-multiply">
          SYS
        </span>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-32 md:py-48 relative z-10">
        
        {/* Section Header */}
        <div className="mb-24 md:mb-40 flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-mono text-sm tracking-[0.3em] text-[#0A0A0A]/50 mb-6 flex items-center gap-4 uppercase"
            >
              <span>{'{ 03 }'}</span>
              <span className="w-12 h-px bg-[#0A0A0A]/20" />
              <span className="text-[#0A0A0A]/60">LIFECYCLE</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[42px] md:text-[60px] lg:text-[72px] font-black text-[#0A0A0A] leading-[1.05] tracking-tight max-w-3xl text-metallic-dark"
            >
              מחזור חיי פרויקט
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full md:w-auto max-w-sm"
          >
            <p className="text-[18px] md:text-[20px] text-[#0A0A0A]/70 font-medium">
              כל פרויקט עובר <strong className="text-[#0A0A0A]">{steps.length} שלבים קריטיים</strong>. ללא פשרות, בשליטה מלאה, משלב התכנון ועד למסירה בשטח.
            </p>
          </motion.div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          
          {/* Right Column (DOM First in RTL) - Step List (~45%) */}
          <div className="w-full lg:w-[45%] relative">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 right-[25px] w-[2px] bg-[#0A0A0A]/10 hidden lg:block" />
            
            {/* Scroll progress indicator line over the timeline */}
            <motion.div 
              className="absolute top-0 right-[25px] w-[2px] bg-[#F5B400] origin-top hidden lg:block z-10"
              style={{ scaleY: scrollYProgress, height: '100%' }}
            />

            <div className="flex flex-col gap-0 pb-[30vh]">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPast = activeStep > idx;
                
                return (
                  <button
                    type="button"
                    key={step.id}
                    aria-current={isActive ? 'step' : undefined}
                    className="relative py-8 cursor-pointer group lg:pr-16 text-right w-full focus-visible:outline-2 focus-visible:outline-[#F5B400]"
                    onClick={() => {
                      // Smooth scroll to this item's proportional position
                      if (containerRef.current) {
                        const rect = containerRef.current.getBoundingClientRect();
                        const scrollY = window.scrollY;
                        const targetY = scrollY + rect.top + (rect.height * (idx / steps.length));
                        window.scrollTo({ top: targetY - window.innerHeight / 3, behavior: 'smooth' });
                      }
                      setActiveStep(idx);
                    }}
                  >
                    {/* Circle Node (Desktop) */}
                    <div className={`absolute top-1/2 -translate-y-1/2 right-[19px] w-[14px] h-[14px] rounded-none rotate-45 border-2 transition-all duration-300 hidden lg:block z-20 ${
                      isActive ? 'bg-[#F5B400] border-[#F5B400] scale-125' : 
                      isPast ? 'bg-[#0A0A0A] border-[#0A0A0A]' : 'bg-[#F5F5F3] border-[#0A0A0A]/20 group-hover:border-[#0A0A0A]/40'
                    }`} />

                    <div className="flex flex-col">
                      <div className="flex items-end gap-6 mb-2">
                        <div className={`font-mono text-xl md:text-2xl transition-all duration-300 tabular-nums leading-none ${isActive ? 'text-[#F5B400] font-bold' : 'text-[#0A0A0A]/30 group-hover:text-[#0A0A0A]/60'}`}>
                          {String(step.order).padStart(2, '0')}
                        </div>
                        <h4 className={`text-2xl md:text-3xl transition-all duration-300 leading-none ${isActive ? 'text-[#0A0A0A] font-black' : 'text-[#0A0A0A]/40 font-bold group-hover:text-[#0A0A0A]/70'}`}>
                          {step.labelHe}
                        </h4>
                      </div>
                      
                      {/* Mobile description (accordion style) */}
                      <div className="lg:hidden mt-4 overflow-hidden">
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <p className="text-[#0A0A0A]/70 leading-relaxed font-medium mb-2">
                                {step.description}
                              </p>
                              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#F5B400] font-bold">
                                {step.labelEn}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left Column - Detail Panel (~55%) (Desktop Sticky) */}
          <div className="hidden lg:block w-[55%] sticky top-[25vh] h-[60vh] max-h-[600px]">
            <AnimatePresence mode="wait">
              {activeStep >= 0 && steps[activeStep] && (
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className="bg-[#0A0A0A] text-[#F5F5F3] h-full p-16 flex flex-col justify-between relative overflow-hidden bg-noise group"
                >
                  {/* Big background number */}
                  <div className="absolute -bottom-10 left-10 text-[200px] font-black text-white/5 leading-none tabular-nums font-mono select-none group-hover:scale-110 transition-transform duration-1000">
                    {String(steps[activeStep].order).padStart(2, '0')}
                  </div>
                  
                  {/* Accent geometry */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#F5B400] opacity-0 group-hover:opacity-10 transition-opacity duration-700" />

                  <div>
                    <div className="font-mono text-xs text-[#F5B400] tracking-[0.25em] uppercase mb-8 flex items-center gap-3">
                      <span className="w-2 h-2 bg-[#F5B400] block" />
                      {steps[activeStep].labelEn}
                    </div>
                    
                    <h3 className="text-[48px] font-black text-white mb-8 leading-[1.1] text-metallic">
                      {steps[activeStep].labelHe}
                    </h3>
                    
                    <p className="text-[22px] text-white/70 leading-relaxed font-medium max-w-md">
                      {steps[activeStep].description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto z-10 pt-10 border-t border-white/10">
                    <span className="text-white/40 font-mono text-sm tracking-widest uppercase">Stage Status:</span>
                    <span className="text-[#F5B400] font-mono text-sm font-bold tracking-widest uppercase">Active</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
