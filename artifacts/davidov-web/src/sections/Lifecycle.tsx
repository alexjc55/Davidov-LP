import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';

// Full lifecycle content — 11 steps, structured text shown on selection.
type LifecycleStep = {
  order: number;
  labelHe: string;
  labelEn: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};

const STEPS: LifecycleStep[] = [
  {
    order: 1,
    labelHe: 'ניהול פרויקט',
    labelEn: 'PROJECT MANAGEMENT',
    paragraphs: [
      'כל פרויקט מקבל מנהל פרויקט אישי המלווה את הלקוח לאורך כל הדרך.',
      'מנהל הפרויקט מרכז את התהליך מול הלקוח, האדריכל, צוות המדידות, המחלקה ההנדסית, הייצור, הלוגיסטיקה וההתקנה.',
    ],
    closing: 'גורם אחראי אחד שמכיר את הפרויקט ויכול לספק תמונת מצב עדכנית בכל שלב.',
  },
  {
    order: 2,
    labelHe: 'מדידות',
    labelEn: 'MEASUREMENTS',
    paragraphs: [
      'המדידות מבוצעות על ידי אנשי מקצוע העובדים עם החברה.',
      'הנתונים שנאספים באתר משמשים כבסיס לתכנון ההנדסי ולייצור.',
      'במקרים מורכבים ניתן לבצע בחינה טכנית של הפתרון באתר עצמו.',
    ],
  },
  {
    order: 3,
    labelHe: 'ייעוץ הנדסי',
    labelEn: 'ENGINEERING CONSULTING',
    paragraphs: [
      'לפני תחילת הייצור נבחן הפתרון מבחינה מקצועית.',
      'הצוות הטכנולוגי מסייע בהתאמת הפתרון לדרישות הפרויקט, לתכנון האדריכלי, למיקום ההתקנה ולדרישות הבטיחות.',
    ],
    closing: 'לפתור בעיות טכניות בשלב התכנון ולא באתר בזמן ההתקנה.',
  },
  {
    order: 4,
    labelHe: 'תכנון קונסטרוקטיבי',
    labelEn: 'STRUCTURAL DESIGN',
    paragraphs: [
      'הפרויקט מתורגם לפתרון קונסטרוקטיבי מפורט. נבחנים:',
    ],
    bullets: ['מידות', 'גיאומטריה', 'חיבורים', 'נקודות עיגון', 'אלמנטים קונסטרוקטיביים', 'התאמה למבנה'],
    closing: 'העבודה מתבצעת באמצעות כלים מקצועיים לתכנון הנדסי.',
  },
  {
    order: 5,
    labelHe: 'תכנון 3D',
    labelEn: '3D DESIGN',
    paragraphs: [
      'כל מוצר עובר תכנון מפורט בתלת־ממד לפני העברתו לייצור.',
      'המודל מאפשר לבדוק מראש את המידות, הגיאומטריה, החיבורים ונקודות העיגון.',
      'במידת הצורך החומר מוצג לאדריכל/לקוח לצורך אישור.',
    ],
    closing: 'לא מייצרים לפני שהפתרון ברור.',
  },
  {
    order: 6,
    labelHe: 'ייצור',
    labelEn: 'PRODUCTION',
    paragraphs: [
      'לאחר אישור התכנון, ההזמנה מועברת לייצור.',
      'DAVIDOV & CO LTD עובדת עם רשת של 4 מפעלי ייצור מתמחים. המודל מאפשר לנהל מספר פרויקטים במקביל ולשמור על זמני ייצור ואספקה.',
      'כל מוצר מיוצר בהתאם למסמכי העבודה ולשרטוטים שאושרו.',
    ],
  },
  {
    order: 7,
    labelHe: 'בקרת איכות',
    labelEn: 'QUALITY CONTROL',
    paragraphs: [
      'לפני העברת המוצר לשלב הבא מתבצעת בקרת איכות. נבדקים בין היתר:',
    ],
    bullets: ['התאמה לשרטוטים', 'מידות', 'גיאומטריה', 'איכות החיבורים', 'איכות העבודה', 'איכות הציפוי'],
    closing: 'לזהות ולפתור בעיות לפני שהמוצר מגיע לאתר.',
  },
  {
    order: 8,
    labelHe: 'לוגיסטיקה',
    labelEn: 'LOGISTICS',
    paragraphs: [
      'החברה מנהלת את הלוגיסטיקה והאספקה לאתר.',
      'מערך הלוגיסטיקה כולל משאית של החברה ושותפים קבועים עם משאיות המצוידות במנופי זרוע.',
      'ההובלה מתוכננת בהתאם לתנאי האתר וללוח הזמנים של הפרויקט.',
    ],
  },
  {
    order: 9,
    labelHe: 'אספקה',
    labelEn: 'DELIVERY',
    paragraphs: [
      'המוצרים מגיעים לאתר בהתאם לתוכנית האספקה.',
      'תיאום האספקה נעשה מול מנהל הפרויקט והגורמים באתר.',
    ],
    closing: 'להביא את המוצר הנכון, בזמן הנכון ובתנאים המתאימים להתקנה.',
  },
  {
    order: 10,
    labelHe: 'התקנה',
    labelEn: 'INSTALLATION',
    paragraphs: [
      'ההתקנה מתבצעת על ידי צוותי ההתקנה המקצועיים של החברה.',
      'DAVIDOV & CO LTD מפעילה 6 צוותי התקנה מקצועיים.',
      'היכולת להפעיל מספר צוותים מאפשרת לבצע התקנות במספר אתרים במקביל ולנהל את משאבי ההתקנה בהתאם ללוחות הזמנים.',
    ],
  },
  {
    order: 11,
    labelHe: 'מסירה',
    labelEn: 'HANDOVER',
    paragraphs: [
      'לאחר השלמת ההתקנה מתבצעת קבלה של העבודה.',
      'מנהל הפרויקט ונציג הלקוח בודקים את העבודה ומוודאים התאמה לדרישות ולתכנון שאושר.',
      'לאחר השלמת הבדיקה נחתם פרוטוקול מסירת העבודה.',
    ],
    closing: 'זהו השלב שבו האחריות עוברת לתוצאה הסופית שהלקוח אישר.',
  },
];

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
  const steps = STEPS;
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
              <span>{'{ 04 }'}</span>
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
                  <div key={step.order}>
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
                                <div className="pt-3 pb-1 space-y-2.5">
                                  {step.paragraphs.map((p, i) => (
                                    <p key={i} className="text-[#0A0A0A]/70 text-[15px] leading-relaxed font-medium">
                                      {p}
                                    </p>
                                  ))}
                                  {step.bullets && (
                                    <ul className="space-y-1.5">
                                      {step.bullets.map((b, i) => (
                                        <li key={i} className="flex items-start gap-2.5 text-[#0A0A0A]/70 text-[14px] font-medium leading-relaxed">
                                          <span className="mt-[8px] w-[5px] h-[5px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                                          <span>{b}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                  {step.closing && (
                                    <p className="text-[#0A0A0A] text-[15px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-3">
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

                  <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center gap-3 mb-8 flex-none">
                      <span className="font-mono text-[11px] text-[#F5B400] tracking-[0.25em] uppercase font-bold">
                        {activePhase.en}
                      </span>
                      <span className="w-8 h-px bg-[#0A0A0A]/15" />
                      <span className="font-mono text-[11px] text-[#0A0A0A]/40 tracking-[0.25em] uppercase">
                        {steps[activeStep]?.labelEn}
                      </span>
                    </div>

                    <h3 className="flex-none text-[32px] xl:text-[38px] font-black text-[#0A0A0A] mb-5 leading-[1.1]">
                      {steps[activeStep]?.labelHe}
                    </h3>

                    <div className="max-w-xl space-y-3 flex-1 min-h-0 overflow-y-auto pl-2">
                      {steps[activeStep]?.paragraphs.map((p, i) => (
                        <p key={i} className="text-[15px] xl:text-[16px] text-[#0A0A0A]/65 leading-relaxed font-medium">
                          {p}
                        </p>
                      ))}
                      {steps[activeStep]?.bullets && (
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                          {steps[activeStep].bullets!.map((b, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-[#0A0A0A]/65 text-[14px] xl:text-[15px] font-medium leading-relaxed">
                              <span className="mt-[8px] w-[5px] h-[5px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {steps[activeStep]?.closing && (
                        <p className="text-[#0A0A0A] text-[15px] xl:text-[16px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-3">
                          {steps[activeStep].closing}
                        </p>
                      )}
                    </div>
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

        {/* Digital layer — the system that connects all stages behind the scenes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="mt-20 lg:mt-28 border border-[#0A0A0A]/10 bg-white"
        >
          <div className="px-6 md:px-10 pt-8 pb-2 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#F5B400] font-bold">
              DIGITAL LAYER
            </span>
            <span className="text-[15px] font-black text-[#0A0A0A]">
              מערכת דיגיטלית אחת מחברת את כל השלבים
            </span>
            <span className="flex-1 h-px bg-[#0A0A0A]/10" />
          </div>
          <div className="px-6 md:px-10 pb-8 pt-4 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8">
            {DIGITAL_LAYER.map((item, i) => (
              <div key={item.en} className="relative py-3 pl-3">
                {/* connector line between items on desktop */}
                {i < DIGITAL_LAYER.length - 1 && (
                  <span className="hidden xl:block absolute top-1/2 left-0 w-3 h-px bg-[#F5B400]/50" aria-hidden="true" />
                )}
                <div className="font-mono text-[12px] tracking-[0.15em] text-[#0A0A0A] font-bold">
                  {item.en}
                </div>
                <div className="text-[13px] text-[#0A0A0A]/55 font-medium mt-1">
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
          className="mt-14 text-center text-[24px] md:text-[32px] font-black text-[#0A0A0A] leading-tight"
        >
          כל שלבי הפרויקט. <span className="text-[#F5B400]">מערכת אחת.</span> אחריות אחת.
        </motion.p>
      </div>
    </section>
  );
}
