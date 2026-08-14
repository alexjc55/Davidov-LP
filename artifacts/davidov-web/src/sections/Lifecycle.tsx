import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useListLifecycleSteps } from '@workspace/api-client-react';
import { defaultLifecycleSteps } from '../data/defaults';
import { ChevronDown } from 'lucide-react';

export function Lifecycle() {
  const { data: steps = defaultLifecycleSteps } = useListLifecycleSteps();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="bg-[#F5F5F3] py-32 md:py-48" id="method">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-24 max-w-2xl">
          <div className="font-mono text-[12px] tracking-[0.2em] uppercase mb-6 text-[#0A0A0A]/50">
            שיטת העבודה שלנו
          </div>
          <h2 className="text-[42px] md:text-[48px] font-black text-[#0A0A0A] mb-6 leading-tight tracking-tight">
            מחזור חיי פרויקט
          </h2>
          <p className="text-[18px] md:text-[20px] text-[#0A0A0A]/70">
            כל פרויקט עובר {steps.length} שלבים. כל שלב בשליטה מלאה.
          </p>
        </div>

        {/* Layout */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 relative">
          
          {/* Right Column (DOM First) - Step List (~40%) */}
          <div className="w-full md:w-[40%] relative">
            {/* Thin line on the physical left of this column (end in RTL) */}
            <div className="absolute top-0 bottom-0 left-0 w-px bg-black/10 hidden md:block"></div>
            
            <div className="flex flex-col">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                
                return (
                  <div key={step.id} className="relative">
                    {/* Desktop Item */}
                    <div 
                      onClick={() => setActiveStep(idx)}
                      className="hidden md:flex cursor-pointer relative py-5 items-center gap-6 group"
                    >
                      {/* Active yellow bar indicator */}
                      {isActive && (
                        <motion.div 
                          layoutId="activeIndicator"
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary z-10"
                        />
                      )}
                      
                      <div className={`font-mono text-[14px] w-6 transition-colors ${isActive ? 'text-primary font-bold' : 'text-[#0A0A0A]/30 group-hover:text-[#0A0A0A]/60'}`}>
                        {String(step.order).padStart(2, '0')}
                      </div>
                      
                      <div className={`text-[20px] transition-all duration-300 origin-right ${isActive ? 'text-[#0A0A0A] font-black scale-[1.05]' : 'text-[#0A0A0A]/50 font-bold group-hover:text-[#0A0A0A]'}`}>
                        {step.labelHe}
                      </div>
                      
                      <div className={`font-mono text-[11px] tracking-widest uppercase transition-colors ${isActive ? 'text-[#0A0A0A]/40' : 'text-transparent group-hover:text-[#0A0A0A]/20'}`}>
                        {step.labelEn}
                      </div>
                    </div>

                    {/* Mobile Accordion Item */}
                    <div className="md:hidden border-b border-black/5 last:border-0">
                      <div 
                        onClick={() => setActiveStep(isActive ? -1 : idx)}
                        className="py-6 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-6">
                          <div className={`font-mono text-[14px] ${isActive ? 'text-primary font-bold' : 'text-[#0A0A0A]/40'}`}>
                            {String(step.order).padStart(2, '0')}
                          </div>
                          <div className={`text-[20px] ${isActive ? 'text-[#0A0A0A] font-black' : 'text-[#0A0A0A]/70 font-bold'}`}>
                            {step.labelHe}
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-[#0A0A0A]/40 transition-transform ${isActive ? 'rotate-180' : ''}`} />
                      </div>
                      
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-8 pl-12">
                              <div className="font-mono text-[11px] text-primary tracking-widest uppercase mb-3">
                                {step.labelEn}
                              </div>
                              <p className="text-[#0A0A0A]/70 leading-relaxed">
                                {step.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Column (DOM Second) - Detail Panel (~60%) */}
          <div className="hidden md:block w-full md:w-[60%] sticky top-32 h-fit">
            <AnimatePresence mode="wait">
              {activeStep >= 0 && (
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white p-12 lg:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-black/[0.03]"
                >
                  <div className="text-[120px] lg:text-[140px] font-black text-[#F5F5F3] leading-[0.8] mb-8 -mr-6 tracking-tighter select-none">
                    {String(steps[activeStep].order).padStart(2, '0')}
                  </div>
                  
                  <h3 className="text-[32px] lg:text-[36px] font-black text-[#0A0A0A] mb-6">
                    {steps[activeStep].labelHe}
                  </h3>
                  
                  <p className="text-[18px] text-[#0A0A0A]/70 leading-relaxed mb-10 max-w-lg">
                    {steps[activeStep].description}
                  </p>
                  
                  <div className="inline-block px-4 py-2 bg-[#F5F5F3] font-mono text-[11px] text-[#0A0A0A]/60 tracking-widest uppercase font-bold">
                    {steps[activeStep].labelEn}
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
