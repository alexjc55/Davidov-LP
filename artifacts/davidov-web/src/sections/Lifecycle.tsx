import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { useListLifecycleSteps } from '@workspace/api-client-react';
import { DEFAULT_LIFECYCLE_STEPS } from '../data/lifecycle';

// Full lifecycle content — 11 steps, structured text shown on selection.
type LifecycleStep = {
  order: number;
  labelHe: string;
  labelEn: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};


// The digital layer that runs through the whole cycle
const DIGITAL_LAYER = [
  { en: 'CRM', he: 'ניהול לקוח ותקשורת' },
  { en: 'AI', he: 'סיוע בתהליכי העבודה' },
  { en: 'ERP', he: 'ניהול ההזמנה והייצור' },
  { en: 'ENGINEERING', he: 'תכנון' },
  { en: 'PRODUCTION', he: 'ייצור' },
  { en: 'LOGISTICS', he: 'לוגיסטיקה' },
  { en: 'INSTALLATION', he: 'התקנה' },
  { en: 'HANDOVER', he: 'מסירה' },
];

// Group the 11 steps into 3 phases so the eye gets natural "chapters"
// instead of one monotonous list.
const PHASES = [
  { title: 'תכנון והנדסה', en: 'PLANNING & ENGINEERING', from: 0, to: 4, img: '/images/phase-planning.jpg' },
  { title: 'ייצור ובקרה', en: 'PRODUCTION & QC', from: 5, to: 6, img: '/images/phase-production.jpg' },
  { title: 'אספקה והתקנה', en: 'DELIVERY & INSTALLATION', from: 7, to: 10, img: '/images/phase-installation.jpg' },
];

function phaseOf(idx: number) {
  return PHASES.find(p => idx >= p.from && idx <= p.to) ?? PHASES[PHASES.length - 1];
}

export function Lifecycle() {
  // Content managed via Admin (lifecycle_steps table); defaults are a safe fallback.
  const { data } = useListLifecycleSteps();
  const steps: LifecycleStep[] =
    data && data.length > 0
      ? data.map((r) => ({
          order: r.order,
          labelHe: r.labelHe,
          labelEn: r.labelEn,
          paragraphs: r.paragraphs,
          bullets: r.bullets.length > 0 ? r.bullets : undefined,
          closing: r.closing ?? undefined,
        }))
      : DEFAULT_LIFECYCLE_STEPS;
  const [activeStep, setActiveStep] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  // Scroll-driven step switching, calibrated to the step LIST (not the whole
  // section): switching starts only once the list is on screen and finishes
  // while the sticky card is still fully pinned and readable.
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 0.6', 'end 0.72'],
  });

  // A fresh manual (click) selection must not be overridden by scroll-sync.
  const manualUntilRef = useRef(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (steps.length === 0) return;
      if (Date.now() < manualUntilRef.current) return;
      const stepIndex = Math.min(
        Math.max(0, Math.floor(latest * steps.length)),
        steps.length - 1,
      );
      setActiveStep((prev) => (prev === stepIndex ? prev : stepIndex));
    });
  }, [scrollYProgress, steps.length]);

  const activePhase = phaseOf(activeStep);

  return (
    <section className="bg-[#0A0A0A] bg-noise relative overflow-x-clip" id="lifecycle" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12 py-32 md:py-44 relative z-10">

        {/* Section Header */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row justify-between items-start md:items-end gap-10" dir="rtl">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-mono text-sm tracking-[0.3em] text-[#F5B400] mb-6 flex items-center gap-4 uppercase flex-wrap"
            >
              <span className="whitespace-nowrap flex-none">{'{ 05 }'}</span>
              <span className="w-8 md:w-12 h-px bg-[#F5B400]/50 flex-none" />
              <span className="text-white/60">LIFECYCLE</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[38px] md:text-[60px] lg:text-[72px] font-black text-white leading-[1.05] tracking-tight max-w-3xl text-metallic break-words"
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
            <p className="text-[18px] md:text-[20px] text-white/70 font-medium">
              כל פרויקט עובר <strong className="text-white">{steps.length} שלבים</strong> בשלוש פאזות — משלב התכנון ועד למסירה בשטח.
            </p>
          </motion.div>
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Right Column (DOM First in RTL) - Step List */}
          <div className="w-full lg:w-[45%] relative">
            {/* Timeline line */}
            <div className="absolute top-0 bottom-0 right-[25px] w-px bg-white/10 hidden lg:block" />
            <motion.div
              className="absolute top-0 right-[25px] w-px bg-[#F5B400] origin-top hidden lg:block z-10"
              animate={{ scaleY: steps.length > 0 ? (activeStep + 1) / steps.length : 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ height: '100%' }}
            />

            <div className="flex flex-col lg:pb-[45vh]" ref={listRef}>
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPast = activeStep > idx;
                const phase = phaseOf(idx);
                const isPhaseStart = phase.from === idx;

                return (
                  <div key={step.order}>
                    {/* Phase divider — breaks the monotony of 11 identical rows */}
                    {isPhaseStart && (
                      <div className={`flex items-center gap-4 pt-10 pb-4 lg:pr-16 ${idx === 0 ? 'pt-0' : ''}`}>
                        <span className="font-mono text-[13px] md:text-[11px] tracking-[0.25em] uppercase text-[#F5B400] font-bold flex-none whitespace-nowrap">
                          {phase.en}
                        </span>
                        <span className="text-[15px] font-black text-white whitespace-nowrap flex-none">
                          {phase.title}
                        </span>
                        <span className="flex-1 h-px bg-white/10" />
                      </div>
                    )}

                    <button
                      type="button"
                      aria-current={isActive ? 'step' : undefined}
                      className="relative py-4 cursor-pointer group lg:pr-16 text-right w-full focus-visible:outline-2 focus-visible:outline-[#F5B400]"
                      onClick={() => {
                        // Manual selection wins over scroll-sync for a moment.
                        manualUntilRef.current = Date.now() + 1200;
                        setActiveStep(idx);
                      }}
                    >
                      {/* Node */}
                      <div className={`absolute top-1/2 -translate-y-1/2 right-[21px] w-[9px] h-[9px] rotate-45 transition-all duration-500 hidden lg:block z-20 ${
                        isActive ? 'bg-[#F5B400] scale-125' :
                        isPast ? 'bg-white/60' : 'bg-[#0A0A0A] border border-white/25 group-hover:border-white/50'
                      }`} />

                      <div className="flex flex-col">
                        <div className="flex items-center gap-4 md:gap-5">
                          <div className={`font-mono text-base md:text-lg transition-colors duration-500 tabular-nums leading-none whitespace-nowrap flex-none ${isActive ? 'text-[#F5B400] font-bold' : 'text-white/30 group-hover:text-white/60'}`}>
                            {String(step.order).padStart(2, '0')}
                          </div>
                          <h4 className={`text-xl md:text-2xl transition-colors duration-500 leading-none break-words ${isActive ? 'text-white font-black' : 'text-white/45 font-bold group-hover:text-white/70'}`}>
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
                                <div className="pt-3 pb-1 space-y-2.5">
                                  {step.paragraphs.map((p, i) => (
                                    <p key={i} className="text-white/70 text-[15px] leading-relaxed font-medium">
                                      {p}
                                    </p>
                                  ))}
                                  {step.bullets && (
                                    <ul className="space-y-1.5">
                                      {step.bullets.map((b, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-white/70 text-[14px] font-medium leading-relaxed">
                                          <span className="mt-[8px] w-[5px] h-[5px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                                          <span>{b}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                  {step.closing && (
                                    <p className="text-white text-[15px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-3">
                                      {step.closing}
                                    </p>
                                  )}
                                </div>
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
          <div className="hidden lg:block w-[55%] sticky top-[10vh] h-[74vh] min-h-[520px] max-h-[680px]">
            <div className="relative h-full bg-[#111213] border border-white/10 overflow-hidden">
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
                  <div className="absolute inset-0 bg-gradient-to-l from-[#111213] via-[#111213]/75 to-[#111213]/25" />
                </motion.div>
              </AnimatePresence>

              {/* Yellow phase progress bar on top */}
              <div className="absolute top-0 right-0 left-0 h-[3px] bg-white/10">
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
                  className="relative z-10 h-full p-10 xl:p-12 flex flex-col justify-between"
                >
                  {/* Big quiet number */}
                  <div className="absolute -bottom-8 left-8 text-[180px] font-black text-white/[0.05] leading-none tabular-nums font-mono select-none pointer-events-none">
                    {String(steps[activeStep]?.order ?? 1).padStart(2, '0')}
                  </div>

                  <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center gap-3 mb-8 flex-none">
                      <span className="font-mono text-[11px] text-[#F5B400] tracking-[0.25em] uppercase font-bold">
                        {activePhase.en}
                      </span>
                      <span className="w-8 h-px bg-white/15" />
                      <span className="font-mono text-[11px] text-white/40 tracking-[0.25em] uppercase">
                        {steps[activeStep]?.labelEn}
                      </span>
                    </div>

                    <h3 className="flex-none text-[32px] xl:text-[38px] font-black text-white mb-5 leading-[1.1]">
                      {steps[activeStep]?.labelHe}
                    </h3>

                    <div
                      className="max-w-xl space-y-3 flex-1 min-h-0 overflow-y-auto overscroll-contain pl-2"
                      data-lenis-prevent
                      tabIndex={0}
                      aria-label="פרטי השלב"
                    >
                      {steps[activeStep]?.paragraphs.map((p, i) => (
                        <p key={i} className="text-[15px] xl:text-[16px] text-white/65 leading-relaxed font-medium">
                          {p}
                        </p>
                      ))}
                      {steps[activeStep]?.bullets && (
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                          {steps[activeStep].bullets!.map((b, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-white/65 text-[14px] xl:text-[15px] font-medium leading-relaxed">
                              <span className="mt-[8px] w-[5px] h-[5px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {steps[activeStep]?.closing && (
                        <p className="text-white text-[15px] xl:text-[16px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-3">
                          {steps[activeStep].closing}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/10 relative z-10">
                    <span className="text-white/40 font-mono text-xs tracking-widest uppercase">
                      שלב {String(steps[activeStep]?.order ?? 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                    </span>
                    <span className="text-white font-black text-sm">
                      {activePhase.title}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Digital layer — the system that connects all stages behind the scenes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="mt-20 lg:mt-28 border border-white/10 bg-[#111213]"
        >
          <div className="px-6 md:px-10 pt-8 pb-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="font-mono text-[13px] md:text-[11px] tracking-[0.25em] uppercase text-[#F5B400] font-bold whitespace-nowrap flex-none">
                DIGITAL LAYER
              </span>
              <span className="sm:hidden flex-1 h-px bg-white/10" />
            </div>
            <span className="text-[15px] font-black text-white">
              מערכת דיגיטלית אחת מחברת את כל השלבים
            </span>
            <span className="hidden sm:block flex-1 h-px bg-white/10" />
          </div>
          <div className="px-6 md:px-10 pb-8 pt-4 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-y-4">
            {DIGITAL_LAYER.map((item, i) => (
              <div key={item.en} className="relative py-1 md:py-3 pl-3">
                {/* connector line between items on desktop */}
                {i < DIGITAL_LAYER.length - 1 && (
                  <span className="hidden xl:block absolute top-1/2 left-0 w-3 h-px bg-[#F5B400]/50" aria-hidden="true" />
                )}
                <div className="font-mono text-[13px] md:text-[12px] tracking-[0.15em] text-white font-bold pr-1">
                  {item.en}
                </div>
                <div className="text-[14px] md:text-[13px] text-white/55 font-medium mt-1 pr-1">
                  {item.he}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Closing message */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14 text-center text-[24px] md:text-[32px] font-black text-white leading-tight"
        >
          כל שלבי הפרויקט. <span className="text-[#F5B400]">מערכת אחת.</span> אחריות אחת.
        </motion.p>
      </div>
    </section>
  );
}
