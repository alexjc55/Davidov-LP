import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { useListLifecycleSteps } from '@workspace/api-client-react';
import { defaultLifecycleSteps } from '../data/defaults';

// Group the 11 steps into 3 phases so the eye gets natural "chapters"
// instead of one monotonous list.
const PHASES = [
  { title: 'תכנון והנדסה', en: 'PLANNING & ENGINEERING', from: 0, to: 5, img: '/images/phase-planning.jpg' },
  { title: 'ייצור ובקרה', en: 'PRODUCTION & QC', from: 6, to: 7, img: '/images/phase-production.jpg' },
  { title: 'אספקה והתקנה', en: 'DELIVERY & INSTALLATION', from: 8, to: 10, img: '/images/phase-installation.jpg' },
];

function phaseOf(idx: number) {
  return PHASES.find(p => idx >= p.from && idx <= p.to) ?? PHASES[PHASES.length - 1];
}

export function Lifecycle() {
  const { data: steps = defaultLifecycleSteps } = useListLifecycleSteps();
  const [activeStep, setActiveStep] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (steps.length === 0) return;
      const stepIndex = Math.min(
        Math.max(0, Math.floor(latest * steps.length)),
        steps.length - 1
      );
      setActiveStep(prev => (prev === stepIndex ? prev : stepIndex));
    });
  }, [scrollYProgress, steps.length]);

  const activePhase = phaseOf(activeStep);

  return (
    <section className="bg-[#F5F5F3] relative" id="lifecycle" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12 py-32 md:py-44 relative z-10">

        {/* Section Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row justify-between items-end gap-10">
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
              כל פרויקט עובר <strong className="text-[#0A0A0A]">{steps.length} שלבים</strong> בשלוש פאזות — משלב התכנון ועד למסירה בשטח.
            </p>
          </motion.div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Right Column (DOM First in RTL) - Step List */}
          <div className="w-full lg:w-[45%] relative">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 right-[25px] w-px bg-[#0A0A0A]/10 hidden lg:block" />
            <motion.div
              className="absolute top-0 right-[25px] w-px bg-[#F5B400] origin-top hidden lg:block z-10"
              style={{ scaleY: scrollYProgress, height: '100%' }}
            />

            <div className="flex flex-col pb-[25vh]">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPast = activeStep > idx;
                const phase = phaseOf(idx);
                const isPhaseStart = phase.from === idx;

                return (
                  <div key={step.id}>
                    {/* Phase divider — breaks the monotony of 11 identical rows */}
                    {isPhaseStart && (
                      <div className={`flex items-center gap-4 pt-10 pb-4 lg:pr-16 ${idx === 0 ? 'pt-0' : ''}`}>
                        <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5B400] font-bold">
                          {phase.en}
                        </span>
                        <span className="text-[15px] font-black text-[#0A0A0A]">
                          {phase.title}
                        </span>
                        <span className="flex-1 h-px bg-[#0A0A0A]/10" />
                      </div>
                    )}

                    <button
                      type="button"
                      aria-current={isActive ? 'step' : undefined}
                      className="relative py-4 cursor-pointer group lg:pr-16 text-right w-full focus-visible:outline-2 focus-visible:outline-[#F5B400]"
                      onClick={() => {
                        if (containerRef.current) {
                          const rect = containerRef.current.getBoundingClientRect();
                          const scrollY = window.scrollY;
                          const targetY = scrollY + rect.top + (rect.height * (idx / steps.length));
                          window.scrollTo({ top: targetY - window.innerHeight / 3, behavior: 'smooth' });
                        }
                        setActiveStep(idx);
                      }}
                    >
                      {/* Node */}
                      <div className={`absolute top-1/2 -translate-y-1/2 right-[21px] w-[9px] h-[9px] rotate-45 transition-all duration-500 hidden lg:block z-20 ${
                        isActive ? 'bg-[#F5B400] scale-125' :
                        isPast ? 'bg-[#0A0A0A]/60' : 'bg-[#F5F5F3] border border-[#0A0A0A]/25 group-hover:border-[#0A0A0A]/50'
                      }`} />

                      <div className="flex flex-col">
                        <div className="flex items-center gap-5">
                          <div className={`font-mono text-base md:text-lg transition-colors duration-500 tabular-nums leading-none ${isActive ? 'text-[#F5B400] font-bold' : 'text-[#0A0A0A]/30 group-hover:text-[#0A0A0A]/60'}`}>
                            {String(step.order).padStart(2, '0')}
                          </div>
                          <h4 className={`text-xl md:text-2xl transition-colors duration-500 leading-none ${isActive ? 'text-[#0A0A0A] font-black' : 'text-[#0A0A0A]/45 font-bold group-hover:text-[#0A0A0A]/70'}`}>
                            {step.labelHe}
                          </h4>
                        </div>

                        {/* Mobile description (accordion style) */}
                        <div className="lg:hidden overflow-hidden">
                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: 'easeOut' }}
                              >
                                <p className="text-[#0A0A0A]/70 leading-relaxed font-medium pt-3 pb-1">
                                  {step.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Left Column - Detail Panel (Desktop Sticky) — light, calm card */}
          <div className="hidden lg:block w-[55%] sticky top-[28vh] h-[46vh] max-h-[480px]">
            <div className="relative h-full bg-white border border-[#0A0A0A]/10 overflow-hidden">
              {/* Thematic phase photo — soft background, fades toward the text side */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.en}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute inset-0 z-0 pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <img
                    src={activePhase.img}
                    alt=""
                    className="w-full h-full object-cover opacity-[0.16] grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-white via-white/75 to-white/25" />
                </motion.div>
              </AnimatePresence>

              {/* Yellow phase progress bar on top */}
              <div className="absolute top-0 right-0 left-0 h-[3px] bg-[#0A0A0A]/5">
                <motion.div
                  className="h-full bg-[#F5B400] origin-right"
                  animate={{ scaleX: (activeStep + 1) / steps.length }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  style={{ width: '100%' }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative z-10 h-full p-12 xl:p-16 flex flex-col justify-between"
                >
                  {/* Big quiet number */}
                  <div className="absolute -bottom-8 left-8 text-[180px] font-black text-[#0A0A0A]/[0.04] leading-none tabular-nums font-mono select-none pointer-events-none">
                    {String(steps[activeStep]?.order ?? 1).padStart(2, '0')}
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-8">
                      <span className="font-mono text-[11px] text-[#F5B400] tracking-[0.25em] uppercase font-bold">
                        {activePhase.en}
                      </span>
                      <span className="w-8 h-px bg-[#0A0A0A]/15" />
                      <span className="font-mono text-[11px] text-[#0A0A0A]/40 tracking-[0.25em] uppercase">
                        {steps[activeStep]?.labelEn}
                      </span>
                    </div>

                    <h3 className="text-[40px] xl:text-[48px] font-black text-[#0A0A0A] mb-6 leading-[1.1]">
                      {steps[activeStep]?.labelHe}
                    </h3>

                    <p className="text-[20px] xl:text-[22px] text-[#0A0A0A]/65 leading-relaxed font-medium max-w-md">
                      {steps[activeStep]?.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-[#0A0A0A]/10 relative z-10">
                    <span className="text-[#0A0A0A]/40 font-mono text-xs tracking-widest uppercase">
                      שלב {String(steps[activeStep]?.order ?? 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                    </span>
                    <span className="text-[#0A0A0A] font-black text-sm">
                      {activePhase.title}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
