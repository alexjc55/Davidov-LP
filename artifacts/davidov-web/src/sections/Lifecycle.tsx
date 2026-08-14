import { useState } from 'react';
import { motion } from 'framer-motion';
import { useListLifecycleSteps } from '@workspace/api-client-react';
import { defaultLifecycleSteps } from '../data/defaults';

export function Lifecycle() {
  const { data: steps = defaultLifecycleSteps } = useListLifecycleSteps();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="bg-[#141414] py-32 relative border-t border-white/5" id="method">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="font-mono text-xs tracking-[0.3em] text-white/60">PROCESS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">מחזור חיי פרויקט</h2>
          </div>
          
          <div className="font-mono text-sm text-white/40 tracking-[0.2em]">
            STEP {String(activeStep + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </div>
        </div>

        {/* Desktop: Interactive Process Map */}
        <div className="hidden lg:block relative">
          {/* Main timeline connecting line */}
          <div className="absolute top-[4.5rem] left-0 right-0 h-px bg-white/10 z-0">
            <motion.div 
              className="absolute top-0 right-0 h-full bg-primary"
              initial={{ width: '0%' }}
              animate={{ width: steps.length > 1 ? `${(activeStep / (steps.length - 1)) * 100}%` : '100%' }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>

          <div className="flex justify-between relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={step.id} 
                className="flex flex-col items-center group cursor-pointer w-24"
                onMouseEnter={() => setActiveStep(idx)}
              >
                {/* Node */}
                <div className={`w-3 h-3 rounded-none rotate-45 transition-all duration-300 mb-8 border ${
                  activeStep === idx 
                    ? 'bg-primary border-primary scale-150 shadow-[0_0_15px_rgba(245,180,0,0.5)]' 
                    : activeStep > idx 
                      ? 'bg-primary border-primary' 
                      : 'bg-[#141414] border-white/30 group-hover:border-white/60'
                }`} />

                {/* Number */}
                <div className={`font-mono text-2xl transition-all duration-300 mb-4 ${
                  activeStep === idx ? 'text-primary font-bold scale-125' : 'text-white/20'
                }`}>
                  {String(step.order).padStart(2, '0')}
                </div>

                {/* English Label */}
                <div className={`text-[10px] font-mono tracking-wider mb-2 text-center transition-colors ${
                  activeStep === idx ? 'text-white' : 'text-white/40'
                }`}>
                  {step.labelEn}
                </div>

                {/* Hebrew Label */}
                <div className={`text-sm font-bold text-center transition-colors ${
                  activeStep === idx ? 'text-white' : 'text-white/50'
                }`}>
                  {step.labelHe}
                </div>
              </div>
            ))}
          </div>

          {/* Active Step Details Panel */}
          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-16 bg-black/40 border border-white/5 p-8 max-w-2xl mx-auto flex gap-8 items-start"
          >
            <div className="text-6xl font-black text-white/5 font-mono leading-none">
              {String(steps[activeStep].order).padStart(2, '0')}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">{steps[activeStep].labelHe}</h3>
              <p className="text-white/70 text-lg leading-relaxed">{steps[activeStep].description}</p>
            </div>
          </motion.div>
        </div>

        {/* Mobile: Vertical Process */}
        <div className="lg:hidden flex flex-col gap-12 relative">
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 right-4 w-px bg-white/10 z-0" />
          
          {steps.map((step, idx) => (
            <div 
              key={step.id}
              className="relative z-10 flex gap-8 pr-1"
              onClick={() => setActiveStep(idx)}
            >
              {/* Node */}
              <div className="flex flex-col items-center mt-2">
                <div className={`w-3 h-3 rounded-none rotate-45 transition-all duration-300 border ${
                  activeStep === idx 
                    ? 'bg-primary border-primary scale-125 shadow-[0_0_10px_rgba(245,180,0,0.5)]' 
                    : activeStep > idx 
                      ? 'bg-primary border-primary' 
                      : 'bg-[#141414] border-white/30'
                }`} />
              </div>

              {/* Content */}
              <div className={`flex-1 transition-all duration-300 ${
                activeStep === idx ? 'opacity-100' : 'opacity-50'
              }`}>
                <div className="flex items-baseline gap-4 mb-2">
                  <div className={`font-mono text-xl ${
                    activeStep === idx ? 'text-primary' : 'text-white/40'
                  }`}>
                    {String(step.order).padStart(2, '0')}
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.labelHe}</h3>
                </div>
                <div className="text-[10px] font-mono tracking-wider text-white/40 mb-3">
                  {step.labelEn}
                </div>
                
                {/* Expandable description on mobile */}
                <motion.div 
                  initial={false}
                  animate={{ 
                    height: activeStep === idx ? 'auto' : 0,
                    opacity: activeStep === idx ? 1 : 0
                  }}
                  className="overflow-hidden"
                >
                  <p className="text-white/70 text-sm leading-relaxed pb-4">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
