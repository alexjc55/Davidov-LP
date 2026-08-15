import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useListProductJourneyStages } from '@workspace/api-client-react';
import type { ProductJourneyStage } from '@workspace/api-client-react';

// { 06 } — "מהשרטוט למוצר": drawing → 3D → production → finished product.
// Interactive stage switcher with one large sticky image. Content is DB-driven
// (product_journey_stages table) and replaceable via Admin in the future.

const STAGE_LABELS: Record<string, string> = {
  drawing: 'DRAWING',
  '3d': '3D MODEL',
  production: 'PRODUCTION',
  finished: 'RESULT',
};

const PLACEHOLDER_HINTS: Record<string, string> = {
  drawing: 'שרטוט הנדסי — יוחלף בקובץ אמיתי',
  '3d': 'מודל תלת־ממד — יוחלף בקובץ אמיתי',
  production: 'צילום ייצור — יוחלף בצילום אמיתי',
  finished: 'צילום המוצר המוגמר — יוחלף בצילום אמיתי',
};

function FileViewer({ stage, onClose }: { stage: ProductJourneyStage; onClose: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const url = stage.technicalFile ?? stage.image ?? '';
  const isPdf = url.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
      if (e.key === 'Tab' && viewerRef.current) {
        const focusables = viewerRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement;
        if (e.shiftKey && (current === first || !viewerRef.current.contains(current))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (current === last || !viewerRef.current.contains(current))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      opener?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      ref={viewerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] bg-black/90 flex flex-col p-3 md:p-6"
      onClick={onClose}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={stage.title}
    >
      <div className="flex items-center justify-between gap-4 mb-3 flex-none" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#F5B400] uppercase flex-none">
            {isPdf ? 'PDF' : 'IMG'}
          </span>
          <span className="text-white font-bold text-[15px] truncate">{stage.title}</span>
        </div>
        <div className="flex items-center gap-2 flex-none">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex h-10 items-center border border-white/20 px-4 font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase hover:border-[#F5B400] hover:text-[#F5B400] transition-colors"
          >
            Open ↗
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירה"
            autoFocus
            className="w-10 h-10 border border-white/20 text-white/70 hover:bg-[#F5B400] hover:border-[#F5B400] hover:text-[#0A0A0A] transition-colors cursor-pointer text-lg"
          >
            ✕
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 bg-[#141414]" onClick={(e) => e.stopPropagation()}>
        {isPdf ? (
          <iframe src={url} title={stage.title} className="w-full h-full border-0" />
        ) : (
          <img src={url} alt={stage.title} className="w-full h-full object-contain" />
        )}
      </div>
    </motion.div>
  );
}

function StageImage({ stage }: { stage: ProductJourneyStage }) {
  if (stage.image) {
    return (
      <img
        src={stage.image}
        alt={stage.title}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(-45deg,transparent,transparent_14px,rgba(255,255,255,0.03)_14px,rgba(255,255,255,0.03)_15px)]">
      <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-white/30">
        {STAGE_LABELS[stage.stage] ?? stage.stage} — FILE PENDING
      </span>
      <span className="text-[12px] text-white/25 font-medium px-6 text-center">
        {PLACEHOLDER_HINTS[stage.stage] ?? ''}
      </span>
    </div>
  );
}

export function DrawingToProduct() {
  const { data: stages = [], isLoading } = useListProductJourneyStages();
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  if (!isLoading && stages.length === 0) return null;

  const active = stages[Math.min(activeIdx, Math.max(stages.length - 1, 0))];

  return (
    <section
      id="drawing-to-product"
      className="bg-[#F5F5F3] border-b border-black/5 relative overflow-hidden"
      dir="rtl"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 lg:mb-16"
        >
          <div className="flex items-center gap-4 mb-6 font-mono text-sm text-[#B8890A] tracking-[0.2em]">
            <span>{'{ 06 }'}</span>
            <span className="w-12 h-px bg-[#B8890A]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-[#0A0A0A]/50">
              DRAWING → 3D → PRODUCTION → PRODUCT
            </span>
          </div>
          <h2 className="text-[32px] md:text-[46px] font-black text-[#0A0A0A] leading-[1.05] max-w-3xl">
            מהשרטוט למוצר
          </h2>
          <p className="mt-5 text-[#0A0A0A]/65 text-[16px] md:text-[18px] font-medium max-w-2xl leading-relaxed">
            כל מוצר מתחיל בתכנון מדויק
          </p>
        </motion.div>

        {active && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-14 items-start">
            {/* Stage navigation + text */}
            <div>
              {/* Stage selector */}
              <div className="border-t border-[#0A0A0A]/10" aria-label="שלבי התהליך">
                {stages.map((s, i) => {
                  const isActive = i === activeIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => setActiveIdx(i)}
                      className={`w-full flex items-center gap-4 py-4 border-b text-right transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? 'border-[#B8890A]/70'
                          : 'border-[#0A0A0A]/10 hover:border-[#0A0A0A]/30'
                      }`}
                    >
                      <span
                        className={`font-mono text-[13px] tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? 'text-[#B8890A]' : 'text-[#0A0A0A]/35'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[16px] md:text-[17px] font-bold transition-colors duration-300 ${
                          isActive ? 'text-[#0A0A0A]' : 'text-[#0A0A0A]/50'
                        }`}
                      >
                        {s.title}
                      </span>
                      <span
                        className={`mr-auto font-mono text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                          isActive ? 'text-[#B8890A]' : 'text-[#0A0A0A]/30'
                        }`}
                      >
                        {STAGE_LABELS[s.stage] ?? s.stage}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active stage text */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="pt-7"
                >
                  <p className="text-[#0A0A0A]/70 text-[15px] md:text-[16px] leading-relaxed max-w-xl whitespace-pre-line">
                    {active.description}
                  </p>

                  {(active.technicalFile || active.image) && active.stage === 'drawing' && (
                    <button
                      type="button"
                      onClick={() => setViewerOpen(true)}
                      className="mt-6 inline-flex h-11 items-center gap-3 border border-[#0A0A0A]/25 px-5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#0A0A0A]/80 hover:border-[#B8890A] hover:text-[#B8890A] transition-colors cursor-pointer"
                    >
                      צפייה בשרטוט
                      <span aria-hidden="true">↗</span>
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Closing message */}
              <div className="mt-10 border-r-2 border-[#F5B400] pr-4">
                <p className="text-[#0A0A0A] text-[15px] font-bold leading-relaxed">
                  הדיוק מתחיל הרבה לפני הייצור.
                </p>
              </div>
            </div>

            {/* Main image — sticky on desktop, swaps per stage */}
            <div className="lg:sticky lg:top-24">
              <div className="relative aspect-[16/11] bg-[#111111] border border-[#0A0A0A]/10 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <StageImage stage={active} />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute top-0 right-0 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#F5B400]">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
                </div>
              </div>

              {/* Stage progress line */}
              <div className="mt-4 flex items-center gap-2" aria-hidden="true">
                {stages.map((s, i) => (
                  <span
                    key={s.id}
                    className={`h-[3px] flex-1 transition-colors duration-500 ${
                      i <= activeIdx ? 'bg-[#F5B400]' : 'bg-[#0A0A0A]/10'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {viewerOpen && active && <FileViewer stage={active} onClose={() => setViewerOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
